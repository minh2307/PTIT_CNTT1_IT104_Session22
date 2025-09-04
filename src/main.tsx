import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import { Buttons } from "./component/Buttons";
import "bootstrap/dist/css/bootstrap.min.css";
import { Exersice02 } from "./component/Exersice02";
import { Cards } from "./component/Cards";
import Dropdowns from "./component/DropDowm";
import { Alerts } from "./component/Alerts";
import { Spinners } from "./component/Spinners";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Bai01 */}
    <Buttons></Buttons>
    {/* Bai02 */}
    <Exersice02></Exersice02>
    {/* Bai03 */}
    <Cards></Cards>
    {/* Bai04 */}
    <Dropdowns></Dropdowns>
    {/* Bai05 */}
    <Alerts></Alerts>
    {/* Bai06 */}
    <Spinners></Spinners>
  </StrictMode>
);
