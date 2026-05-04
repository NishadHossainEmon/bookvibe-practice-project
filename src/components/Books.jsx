import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadList from "./ListedReadList";
import ListedWishList from "./ListedWishList";
import { useState } from "react";

const Books = () => {
  const [sortingType,setSortingType] = useState('')
  return (
    <>
      <div className="flex justify-center mt-2 mb-14">
        <div className="dropdown dropdown-start">
        <div tabIndex={0} role="button" className="btn m-1">
          Sort By ⬇️
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li onClick={() => setSortingType('pages')}>
            <a>Pages</a>
          </li>
          <li onClick={() => setSortingType('ratings')}>
            <a>Ratings</a>
          </li>
        </ul>
      </div></div>
      
      <div className="w-[85%] mx-auto">
        <Tabs>
          <TabList>
            <Tab>Read List</Tab>
            <Tab>Wish List</Tab>
          </TabList>

          <TabPanel>
            <ListedReadList sortingType = {sortingType}></ListedReadList>
          </TabPanel>
          <TabPanel>
            <ListedWishList sortingType = {sortingType}></ListedWishList>
          </TabPanel>
        </Tabs>
      </div>
    </>
  );
};

export default Books;
