/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { DemoSwitcher } from './components/DemoSwitcher';
import ShowcaseHub from './pages/ShowcaseHub';
import JewelleryPage from './pages/JewelleryPage';
import RealEstatePage from './pages/RealEstatePage';
import RestaurantPage from './pages/RestaurantPage';
import GymPage from './pages/GymPage';
import BusinessPage from './pages/BusinessPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ShowcaseHub />} />
        <Route path="/jewellery" element={<JewelleryPage />} />
        <Route path="/real-estate" element={<RealEstatePage />} />
        <Route path="/restaurant" element={<RestaurantPage />} />
        <Route path="/gym" element={<GymPage />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <DemoSwitcher />
    </BrowserRouter>
  );
}
