import { FaRegFolderOpen } from "react-icons/fa6";
import { useState } from "react";
import "../components/DocumentsFolder/Documents.css";
import { NavLink, Routes, Route } from "react-router";
// import StudioWork from "../components/Home/pages/StudioWork";
import Source from "../components/Home/pages/Source";
import BrandAssets from "../components/Home/pages/BrandAssets";
import Test from "../components/Home/pages/Test";
import MiscDocs from "../components/Home/pages/MiscDocs";
import Folders from "../components/Home/Folders";
import Studio from "../components/DocumentsFolder/Studio";

const Documents = () => {
  const [isFolderOpen, setIsFolderOpen] = useState(false);
  return (
    <section className="documents">
      <div className="documents__container">
        <div className="documents__upper">
          <h2 className="documents__upper--title">Quick Access</h2>
          <div className="documents__upper--folders">
            <div className="folders__container">
              <NavLink
                to="/documents/studio"
                className="folders__container--folder"
              >
                <Folders
                  title={"Studio Work"}
                  storage={"2.3 GB"}
                  itemsCount={23}
                />
              </NavLink>
              <NavLink
                to="/documents/source"
                className="folders__container--folder"
              >
                <Folders title={"Source"} storage={"1.2 MB"} itemsCount={1} />
              </NavLink>
              <NavLink
                to="/documents/brandAssets"
                className="folders__container--folder"
              >
                <Folders
                  title={"Brand Assets"}
                  storage={"241 MB"}
                  itemsCount={8}
                />
              </NavLink>
              <NavLink
                to="/documents/test"
                className="folders__container--folder"
              >
                <Folders title={"Test"} storage={"120 KB"} itemsCount={2} />
              </NavLink>
              <NavLink
                to="/documents/miscDocs"
                className="folders__container--folder"
              >
                <Folders
                  title={"Misc Docs"}
                  storage={"4.8 GB"}
                  itemsCount={17}
                />
              </NavLink>
            </div>
          </div>
        </div>
        <div className="documents__bottom">
          <h2 className="documents__upper--title">Folder Details</h2>
          <section className="documents__bottom--folder-details">
            <Routes>
              <Route path="studio" element={<Studio />} />
              <Route path="source" element={<Source />} />
              <Route path="brandAssets" element={<BrandAssets />} />
              <Route path="test" element={<Test />} />
              <Route path="miscDocs" element={<MiscDocs />} />
            </Routes>
          </section>
        </div>
      </div>
    </section>
  );
};

export default Documents;
