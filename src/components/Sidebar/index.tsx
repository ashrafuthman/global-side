import './styles.scss';
import sidebarImg from '../../assets/sidebar-bg.png';
import sidebarTogglerSvg from '../../assets/sidebar-toggler.svg';
import zsSvg from '../../assets/zs.svg';
import taskSvg from '../../assets/task.svg';
import aidCrossSvg from '../../assets/aid-cross.svg';
import badgeSvg from '../../assets/badge.svg';
import handbagSvg from '../../assets/handbag.svg';
import powerIconSvg from '../../assets/power-icon.svg';
import pageSvg from '../../assets/page.svg';
import infoSvg from '../../assets/info.svg';

function Sidebar() {
  return (
    <nav className='sidebar' style={{ backgroundImage: `url(${sidebarImg})` }}>
      <div className='toggler'>
        <button><img src={sidebarTogglerSvg} alt="Toggle Sidebar" /></button>
        <button><img src={zsSvg} alt="Toggle Sidebar" /></button>
      </div>

      <ul className='nav-links'>
        <li><button><img src={taskSvg} alt="Tasks" /></button></li>
        <li><button><img src={handbagSvg} alt="Inventory" /></button></li>
        <li><button><img src={pageSvg} alt="List" /></button></li>
        <li><button><img src={badgeSvg} alt="Achievements" /></button></li>
        <li><button><img src={aidCrossSvg} alt="Health" /></button></li>
      </ul>

      <div className='sidebar-footer'>
        <p>About</p>
        <div className='footer-buttons'>
          <div><img src={zsSvg} alt="Toggle Sidebar" /></div>
          <button><img src={powerIconSvg} alt="Logout" /></button>
        </div>
        <button><img src={infoSvg} alt="Toggle Sidebar" /></button>
      </div>
    </nav>
  );
}

export default Sidebar;
