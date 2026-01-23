import Login from '../components/Login'
import Signup from '../components/SignUp'
import AddOperation from '../pages/admin/AddOperations'
import ViewOperation from '../pages/admin/ViewOperations'
import AdminDashboard from '../pages/AdminDashboard'
import CustomerViewOperation from '../pages/customer/CustomerViewOperations'
import CustomerDashboard from '../pages/CustomerDashboard'
import AddService from '../pages/admin/AddService'
import ViewServices from '../pages/admin/ViewServices'
import ViewMessages from '../pages/admin/ViewMessages'
import ViewQuotes from '../pages/admin/ViewQuotes'
import ViewOrders from '../pages/admin/ViewOrders'
import RequestService from '../pages/customer/RequestService'
import NewInquiry from '../pages/customer/NewInquiry'
import CustomerViewOrders from '../pages/customer/CustomerViewOrders'
import {Route,Routes} from 'react-router-dom'
const AppRoutes = () =>{
  return(
  <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/admin" element={<AdminDashboard />}>
        <Route path='add' element={<AddOperation/>} ></Route>
        <Route path='view' element={<ViewOperation/>} ></Route>
        <Route path='add-service' element={<AddService/>} ></Route>
        <Route path='view-service' element={<ViewServices/>} ></Route>
        <Route path='messages' element={<ViewMessages/>} ></Route>
        <Route path='quotes' element={<ViewQuotes/>} ></Route>
        <Route path='orders' element={<ViewOrders/>} ></Route>
    </Route>
    <Route path="/customer" element={<CustomerDashboard />}>
        <Route path='view' element={<CustomerViewOrders/>}></Route>
        <Route path='request' element={<RequestService/>}></Route>
        <Route path='inquiry' element={<NewInquiry/>}></Route>
    </Route>
  </Routes>)
}

export default AppRoutes;