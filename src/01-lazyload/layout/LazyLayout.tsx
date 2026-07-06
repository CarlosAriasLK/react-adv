import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import { LazyPage1, LazyPage2, LazyPage3 } from "../pages";

export const LazyLayout = () => {

    return (
        <div>
            <h1>Lazy Layout Page</h1>

            <ul>
                <li>
                    <NavLink to="/dashboard-lazy/lazy1">Lazy 1</NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard-lazy/lazy2">Lazy 2</NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard-lazy/lazy3">Lazy 3</NavLink>
                </li>
            </ul>


            <Routes>
                <Route path="lazy1" element={<LazyPage1 />} />
                <Route path="lazy2" element={<LazyPage2 />} />
                <Route path="lazy3" element={<LazyPage3 />} />

                <Route path="*" element={<Navigate to="/dashboard-lazy/lazy1" replace />} />
            </Routes>

        </div>
    )
}

export default LazyLayout;
