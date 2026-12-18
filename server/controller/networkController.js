const UserConnection = require("../model/userConnections");
const User = require("../model/user");

exports.postRequestToConnect = async (req, res, _) => {
  try {
    const { receiverId } = req.body;
    const senderId = req.session.user.userId;

    if (senderId === receiverId) {
      return res.status(400).json({ msg: "You cannot follow yourself" });
    }

    const connection = await UserConnection.findOne({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId },
      ],
    });

    if (!connection) {
      const userNetwork = new UserConnection({
        sender: senderId,
        receiver: receiverId,
      });

      await userNetwork.save();
      return res.status(200).json({ status: "pending" });
    }

    return res.status(200).json({ status: "none" });
  } catch (err) {
    console.error("error while following, error: ", err);
    return res.status(500).json({ status: "can't send invite" });
  }
};

exports.getConnectionData = async (req, res, next) => {
  try {
    const currentUserId = req.session.user.userId;

    const [sentRequest, receivedRequest, totalConnection] = await Promise.all([
      UserConnection.find({
        sender: currentUserId,
        status: "pending",
      })
        .populate("receiver")
        .lean(),

      UserConnection.find({
        receiver: currentUserId,
        status: "pending",
      })
        .populate("sender")
        .lean(),

      UserConnection.find({
        status: "accepted",
        $or: [{ sender: currentUserId }, { receiver: currentUserId }],
      })
        .populate("sender receiver")
        .lean(),
    ]);

    const Connections = totalConnection.map((data) => {
      const connectedUser =
        data.sender._id.toString() === currentUserId
          ? data.receiver
          : data.sender;

      return connectedUser;
    });

    return res
      .status(200)
      .json({ sentRequest, receivedRequest, totalConnection: Connections });
  } catch (error) {
    console.log("error while fetching Connection Data: ", error);
    return res.status(500).json({ msg: "error from server" });
  }
};

exports.patchAcceptedRequestData = async (req, res, _) => {
  try {
    const connection = await UserConnection.findOneAndUpdate(
      {
        _id: req.params.id,
        receiver: req.session.user.userId,
        status: "pending",
      },
      {
        status: "accepted",
      },
      { new: true },
    );

    if (!connection) {
      return res.status(404).json({ status: "Request not found" });
    }

    return res.status(200).json({ status: "Accepted" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "Error" });
  }
};

exports.patchRejectedRequestData = async (req, res, _) => {
  try {
    const connection = await UserConnection.findOneAndDelete({
      _id: req.params.id,
      receiver: req.session.user.userId,
      status: "pending",
    });

    if (!connection) {
      return res.status(404).json({ status: "Request not found" });
    }

    return res.status(200).json({ status: "Rejected" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "Error" });
  }
};

exports.withdrawRequest = async (req, res, next) => {
  try {
    const receiverId = req.params.id;
    const connection = await UserConnection.findOneAndDelete({
      receiver: receiverId,
      status: "pending",
    });

    if (!connection) {
      res.status(400).json({ success: false, message: "connetion not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "withdraw pending request" });
  } catch (error) {
    conosle.error(error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.removeConnectedUser = async (req, res, next) => {
  const currentUserId = req.session.user.userId;
  const targetUserId = req.params.id;

  await UserConnection.findOneAndDelete({
    status: "accepted",
    $or: [
      { sender: currentUserId, receiver: targetUserId },
      { sender: targetUserId, receiver: currentUserId },
    ],
  });

  return res.json("deleted successfully!");
};

exports.getNetworkStatus = async (req, res, next) => {
  try {
    const currentUserId = req.session.user.userId;
    const targetUserId = req.params.id;

    const connection = await UserConnection.findOne({
      $or: [
        { sender: currentUserId, receiver: targetUserId },
        { sender: targetUserId, receiver: currentUserId },
      ],
    });

    if (!connection) {
      return res.status(200).json({ relationship: "Connect" });
    }

    if (connection.status === "accepted") {
      return res.json({ relationship: "Connected" });
    }

    if (connection.status === "pending") {
      const iSender = connection.sender.toString() === currentUserId;
      return res.json({ relationship: iSender ? "Pending" : "Respond" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ error: "error occured while fetching network status" });
  }
};

exports.explorePeoples = async (req, res, next) => {
  try {
    const id = req.session.user.userId;
    const users = await User.find({ _id: { $ne: id } });
    res.status(200).json({ success: true, users });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Error occured, try later" });
  }
};

exports.mutualConnections = async (req, res, next) => {
  // temp id's
  const userId = "6ab8ec58851c648478c5bcba";
  const targetIds = [
    "6ae9f825fafe429e61afc181",
    "6aea0c3b39fb354347d8ace2",
    "6aea0e46015eb5b3f37b8284",
  ];

  const Connections = await UserConnection.find({
    status: "accepted",
    $or: [{ sender: userId }, { receiver: userId }],
  })
    .select("sender receiver")
    .lean();

  const myConnections = new Set(
    Connections.map((conn) =>
      String(conn.sender) === String(userId)
        ? String(conn.receiver)
        : String(conn.sender),
    ),
  );

  const targetConnection = await UserConnection.find({
    status: "accepted",
    $or: [{ sender: { $in: targetIds } }, { receiver: { $in: targetIds } }],
  })
    .select("sender receiver")
    .lean();

  const mutualCounts = {};

  for (const conn of targetConnection) {
    const sender = String(conn.sender);
    const receiver = String(conn.receiver);

    if (myConnections.has(sender)) {
      mutualCounts[receiver] = (mutualCounts[receiver] || 0) + 1;
    }
    if (myConnections.has(receiver)) {
      mutualCounts[sender] = (mutualCounts[sender] || 0) + 1;
    }
  }

  console.log(mutualCounts);

  res.json({ mutualCounts });
};
