import React,{useState} from "react";

import Header from "./Components/Header";
import Banner from "./Components/Banner";
import { Card } from "./Components/Card";
import { IoLogoAndroid } from "react-icons/io";
import { CgWebsite } from "react-icons/cg";
import { TbSocial } from "react-icons/tb";
import { FaApple, FaPaintBrush, FaCloud, FaRobot } from "react-icons/fa";
import { SiFlutter, SiFigma } from "react-icons/si";
import { MdSecurity } from "react-icons/md";
import Heading from "./Components/Heading";

import AddExpense from "./Components/expense/AddExpense";
import { ToastContainer, Flip } from "react-toastify";
import ShowPost from "./components/apicalling/ShowPosts";
function App() {
  // const services = [
    const [services, setServices] = useState([
    {
      id: 1,
      title: "Android Development",
      content:
        "We build high-performance Android apps tailored to your business goals using Java and Kotlin.",
      buttonText: "Learn More",
      icon: <IoLogoAndroid size={80} />,
    },
    {
      id: 2,
      title: "Web Development",
      content:
        "Responsive and scalable web applications built using the latest frontend and backend technologies.",
      buttonText: "Learn More",
      icon: <CgWebsite size={80} />,
    },
    {
      id: 3,
      title: "iOS Development",
      content:
        "Native iOS apps developed with Swift to deliver seamless performance and stunning user experience.",
      buttonText: "Learn More",
      icon: <FaApple size={80} />,
    },
    {
      id: 4,
      title: "UI/UX Design",
      content:
        "Crafting intuitive and visually appealing interfaces using Figma and Adobe XD.",
      buttonText: "Explore Designs",
      icon: <FaPaintBrush size={80} />,
    },
    {
      id: 5,
      title: "Cloud Services",
      content:
        "Deploy, manage, and scale your applications with AWS and Azure cloud platforms.",
      buttonText: "Get Started",
      icon: <FaCloud size={80} />,
    },
    {
      id: 6,
      title: "AI & Machine Learning",
      content:
        "Integrate intelligent AI models into your software to enhance user experience and automation.",
        buttonText: "Discover More",
      icon: <FaRobot size={80} />,
    },
    {
      id: 7,
      title: "Flutter Development",
      content:
        "Cross-platform mobile apps with a single codebase using Flutter and Dart.",
      buttonText: "View Projects",
      icon: <SiFlutter size={80} />,
    },
    {
      id: 8,
      title: "Azure Solutions",
      content:
        "Leverage Microsoft Azure for cloud storage, AI tools, and enterprise-grade deployments.",
      buttonText: "Explore Azure",
      icon: <CgWebsite size={80} />,
    },
    {
      id: 9,
      title: "Cybersecurity",
      content:
        "Protect your systems with advanced security protocols, firewalls, and threat detection.",
      buttonText: "Secure Now",
      icon: <MdSecurity size={80} />,
    },
  
   ]);

  function deleteService(id) {
    const newServices = services.filter((serv) => serv.id != id);
    setServices(newServices);
  }

    return (
    <div>
       <ToastContainer
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
     <Header />
      <ShowPost />
      <Banner />
      <AddExpense />

      <div>
        <Heading heading={`We provide ${services.length} services`} />
      </div>

      <div className="flex px-20 gap-5 flex-wrap">
        {/* {services.map((card) => ( */}
          {services.map((card, index) => (
          <Card
           key={index}
            title={card.title}
            content={card.content}
            buttonText={card.buttonText}
            icon={card.icon}
             id={card.id}
            deleteService={deleteService}
            />
        ))}
      </div>
    </div>
  );
 }
 
export default App;

