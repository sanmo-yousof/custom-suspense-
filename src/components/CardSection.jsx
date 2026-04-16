import getData from "@/lib/getData";
import React, { Suspense, use } from "react";
import Card from "./Card";
import CardPlaceholder from "./CardPlaceholder";

const AllCard = ({ promises, indx }) => {
  const card = use(promises);
  return <Card card={card} id={indx} />;
};

const CardSection = async () => {
  const languages = await getData();
  return (
    <div className="max-w-5xl h-full  w-full">
      <div className="grid grid-cols-1  h-full md:grid-cols-2 lg:grid-cols-3 gap-8 p-6 ">
        {languages.map((card, indx) => (
          <Suspense key={indx} fallback={<CardPlaceholder />}>
            <AllCard promises={card} indx={indx} />
          </Suspense>
        ))}
      </div>
    </div>
  );
};

export default CardSection;
