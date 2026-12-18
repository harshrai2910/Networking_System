const express = require("express");
const networkRouter = express.Router();
const networkController = require("../controller/networkController");
const isAuth = require("../middleware/isAuth");

networkRouter.post("/myNetwork", networkController.postRequestToConnect);

networkRouter.get(
  "/myNetwork/connections",
  networkController.getConnectionData,
);

networkRouter.patch(
  "/myNetwork/:id/accepted",
  networkController.patchAcceptedRequestData,
);

networkRouter.patch(
  "/myNetwork/:id/rejected",
  networkController.patchRejectedRequestData,
);

networkRouter.delete(
  "/myNetwork/:id/withdraw",
  networkController.withdrawRequest,
);

networkRouter.patch(
  "/myNetwork/:id/removeConnection",
  networkController.removeConnectedUser,
);

networkRouter.get(
  "/myNetwork/:id/status",
  isAuth,
  networkController.getNetworkStatus,
);
networkRouter.get("/explore/peoples", isAuth, networkController.explorePeoples);
networkRouter.get("/multuals", networkController.mutualConnections);

module.exports = networkRouter;
