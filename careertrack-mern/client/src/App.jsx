import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import EditApplication from "./pages/EditApplication";
import "./index.css";
export default function App(){
  return <BrowserRouter><Routes><Route element={<Layout/>}><Route index element={<Dashboard/>}/><Route path="/applications" element={<Applications/>}/><Route path="/add" element={<AddApplication/>}/><Route path="/edit/:id" element={<EditApplication/>}/><Route path="*" element={<div className="page"><h1>Page not found</h1><a href="/">Return to dashboard</a></div>}/></Route></Routes></BrowserRouter>;
}
