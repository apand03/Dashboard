import { FaRegFolderOpen } from "react-icons/fa6";
import { useState } from "react";
import "../components/Home/Home.css";
import { NavLink, Routes, Route } from "react-router";
import Details from "../components/Home/pages/Details";
import StudioWork from "../components/Home/pages/StudioWork";
import Source from "../components/Home/pages/Source";
import BrandAssets from "../components/Home/pages/BrandAssets";
import Test from "../components/Home/pages/Test";
import MiscDocs from "../components/Home/pages/MiscDocs";
import Folders from "../components/Home/Folders";

const Home = () => {
  const [isFolderOpen, setIsFolderOpen] = useState(false);
  return (
    <section className="home">
      <div className="home__container">
        <div className="home__upper">
          <h2 className="home__upper--title">Quick Access</h2>
          <div className="home__upper--folders">
            <div className="folders__container">
              <NavLink to="/studioWork" className="folders__container--folder">
                <Folders
                  title={"Studio Work"}
                  storage={"2.3 GB"}
                  itemsCount={23}
                />
              </NavLink>
              <NavLink to="/source" className="folders__container--folder">
                <Folders title={"Source"} storage={"1.2 MB"} itemsCount={1} />
              </NavLink>
              <NavLink to="/brandAssets" className="folders__container--folder">
                <Folders
                  title={"Brand Assets"}
                  storage={"241 MB"}
                  itemsCount={8}
                />
              </NavLink>
              <NavLink to="/test" className="folders__container--folder">
                <Folders title={"Test"} storage={"120 KB"} itemsCount={2} />
              </NavLink>
              <NavLink to="/miscDocs" className="folders__container--folder">
                <Folders
                  title={"Misc Docs"}
                  storage={"4.8 GB"}
                  itemsCount={17}
                />
              </NavLink>
            </div>
          </div>
        </div>
        <div className="home__bottom">
          <h2 className="home__upper--title">Folder Details</h2>
          <section className="home__bottom--folder-details">
            <Routes>
              <Route element={<Details />}>
                <Route path="studioWork" element={<StudioWork />} />
                <Route path="source" element={<Source />} />
                <Route path="brandAssets" element={<BrandAssets />} />
                <Route path="test" element={<Test />} />
                <Route path="miscDocs" element={<MiscDocs />} />
              </Route>
            </Routes>
          </section>
        </div>
      </div>
    </section>
  );
};

export default Home;
