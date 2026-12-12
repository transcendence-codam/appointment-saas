import { createBrowserRouter } from 'react-router';
import App from './App';
import PublicLayout from './layouts/PublicLayout';
import Step1PickService from './pages/Booking/Step1PickService';
import Step2PickStaff from './pages/Booking/Step2PickStaff';
import Step3PickTime from './pages/Booking/Step3PickTime';
import Step4EnterDetails from './pages/Booking/Step4EnterDetails';
import Step5Confirmation from './pages/Booking/Step5Confirmation';
import NotFoundPage from './pages/Error/NotFoundPage';

export const router = createBrowserRouter([
  { path: '/', element: <App /> },
  {
    path: '/b/:slug',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Step1PickService /> },
      { path: 'staff', element: <Step2PickStaff /> },
      { path: 'time', element: <Step3PickTime /> },
      { path: 'details', element: <Step4EnterDetails /> },
      { path: 'done', element: <Step5Confirmation /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);
