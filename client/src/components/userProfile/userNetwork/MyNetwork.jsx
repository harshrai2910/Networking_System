import { useEffect, useState } from "react";
import {
  getConnectionDataFromServer,
  patchIsAcceptedFromServer,
  patchIsRejectedFromServer,
  patchRemovedUserFromServer,
} from "../../../services/networkLinkServices";
import { ReceivedRequest } from "./ReceivedRequest";
import { SentRequest } from "./SentRequest";
import { TotalConnection } from "./TotalConnections";
import { PiUsersThree, PiLinkSimple } from "react-icons/pi";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { BsSend } from "react-icons/bs";
import { Link, useSearchParams } from "react-router-dom";
import ExplorePeople from "./ExplorePeople";

export const MyNetwork = () => {
  const [sentRequest, setSentRequest] = useState([]);
  const [receivedRequest, setReceivedRequest] = useState([]);
  const [totalConnection, setTotalConnection] = useState([]);
  const [isloader, setIsloader] = useState(false);
  const [fetchloader, setFetchloader] = useState(false);

  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "explore";

  const fetchConnectionData = async () => {
    setFetchloader(true);
    const connectionData = await getConnectionDataFromServer();

    setSentRequest(connectionData.sentRequest);
    setReceivedRequest(connectionData.receivedRequest);
    setTotalConnection(connectionData.totalConnection);
    setFetchloader(false);
  };

  useEffect(() => {
    fetchConnectionData();
  }, []);

  const handleAccept = async (id) => {
    setIsloader(true);
    patchIsAcceptedFromServer(id).then((data) => {
      if (data) {
        fetchConnectionData();
        setIsloader(false);
      }
    });
  };

  const handleReject = async (id) => {
    await patchIsRejectedFromServer(id);
    fetchConnectionData();
  };

  const handleRemoveConnection = async (id) => {
    const success = confirm("Are you sure! you want to remove this connection");
    if (success) {
      await patchRemovedUserFromServer(id);
      fetchConnectionData();
    }
  };

  const TABS = [
    {
      id: "explore",
      title: "Explore People",
      description: "Discover students to connect with",
      icon: <PiUsersThree />,
    },
    {
      id: "connections",
      title: "Connections",
      description: "Your network of connected students",
      icon: <PiLinkSimple />,
    },
    {
      id: "received",
      title: "Invites Received",
      description: "Requests from other students",
      icon: <HiOutlineEnvelope />,
    },
    {
      id: "sent",
      title: "Invites Sent",
      description: "Requests you've sent",
      icon: <BsSend />,
    },
  ];

  const NetworkTabs = ({ icon, title, description, active, onclick }) => (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onclick}
      className={`lg:col-span-2 w-full text-left cursor-pointer border rounded-xl md:rounded-lg px-4 py-3 shadow-sm
      transition-colors duration-150
      focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
      ${
        active
          ? "bg-blue-50 border-slate-400"
          : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
      }`}
    >
      <div className="flex items-start gap-2 md:gap-4 flex-col lg:flex-row">
        <div
          aria-hidden="true"
          className={`shrink-0 px-3 py-3 text-xl text-blue-500 rounded-full transition-colors
          ${active ? "bg-blue-100" : "bg-blue-50"}`}
        >
          {icon}
        </div>
        <div className="flex flex-col min-w-0 w-full">
          <h3 className="text-sm sm:text-lg font-medium truncate">{title}</h3>
          <p className="text-xs line-clamp-1">{description}</p>
        </div>
      </div>
    </button>
  );

  return (
    <>
      <div className="flex items-center justify-center flex-col mx-2 mb-16">
        <div className="w-full max-w-6xl flex flex-col gap-3 mt-15 mx-2">
          <div className="w-full grid grid-cols-2 gap-2 lg:grid-cols-8 items-start">
            {TABS.map((t) => (
              <NetworkTabs
                key={t.id}
                title={t.title}
                description={t.description}
                icon={t.icon}
                active={tab === t.id}
                onclick={() => setParams({ tab: t.id })}
              />
            ))}
          </div>

          <div className="w-full bg-white py-5 px-3 rounded-lg shadow-sm border border-slate-200">
            {tab === "explore" && <p>Pending...</p>}
            {/* <ExplorePeople /> */}
            {tab === "connections" && (
              <TotalConnection
                totalConnection={totalConnection}
                handleRemoveConnection={handleRemoveConnection}
                fetchloader={fetchloader}
              />
            )}
            {tab === "received" && (
              <ReceivedRequest
                receivedRequest={receivedRequest}
                handleAccept={handleAccept}
                handleReject={handleReject}
                isloader={isloader}
                setIsloader={setIsloader}
                fetchloader={fetchloader}
              />
            )}
            {tab === "sent" && (
              <SentRequest
                sentRequest={sentRequest}
                fetchloader={fetchloader}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};
