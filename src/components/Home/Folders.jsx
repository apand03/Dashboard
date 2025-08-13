import { IoFolderOpenSharp } from "react-icons/io5";

const Folders = ({ title, storage, itemsCount }) => {
  // Workaround to use the react-icons as a prop
  // const IconNameProp = iconName;

  return (
    <article className="folder">
      <div className="folder--container">
        <div className="folder__icon--container">
          <IoFolderOpenSharp className="folder__icon" />
        </div>
        <h3 className="folder__title">{title}</h3>
        <p className="folder__misc">
          <span className="folder__misc--details folder__misc--details-storage">
            {storage}
          </span>
          <span className="separator"></span>
          <span className="folder__misc--details folder__misc--details-count">
            {itemsCount > 1 ? `${itemsCount} items` : `${itemsCount} item`}
          </span>
        </p>
      </div>
    </article>
  );
};

export default Folders;
