import React, { useEffect, useState } from "react";
import { getPeoplesFromServer } from "../../../services/networkLinkServices";
import PersonCard from "./PersonCard";

const ExplorePeople = () => {
  const [Peoples, setPeoples] = useState([]);
  useEffect(() => {
    getPeoplesFromServer().then((data) => {
      if (data.success) {
        setPeoples(data.users);
      } else {
        alert(data.message);
      }
    });
  }, []);
  return (
    <>
      <h1 className="text-2xl font-medium mb-5">Explore People</h1>

      {Peoples.length <= 0 && <p>No new peoples</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {Peoples.map((people) => (
          <PersonCard key={people._id} user={people} />
        ))}
      </div>
    </>
  );
};

export default ExplorePeople;
