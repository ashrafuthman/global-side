import TaskIcon from "../Icons/TaskIcon";
import type { HeaderProps } from "./type";
import "./styles.scss";

const Header = ({ username, role }: HeaderProps) => (
  <div className="header">
    <div className="headerContent">
      <div className="headerIcon">
        <TaskIcon color="black" size={18} />
      </div>
      <div className="headerInfo">
        <p className="headerUsername">{username}</p>
        <span className="headerRole">{role}</span>
      </div>
    </div>
  </div>
);

export default Header;
