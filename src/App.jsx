import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./Components/Navbar.jsx";
import StatsCards from "./Components/StatsCards.jsx";
import SubHeadings from "./Components/SubHeadings.jsx";
import ProjectFilter from "./Components/ProjectFilter.jsx";
import ProjectsTable from "./Components/ProjectsTable.jsx";
import AddProjectModal from "./Components/AddProjectModal.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Pending");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("project");
    return saved ? JSON.parse(saved) : [] ;
  });
  const [userQuery, setUserQuery] = useState("");
  const [editData, setEditData] = useState(null)

  const CreateProject = () => {
    const projectObj = {
      Title: title,
      ClientName: clientName,
      Amount: amount,
      Deadline: deadline,
      Status: status,
      Id: crypto.randomUUID(),
    };
    setIsModalOpen(false);
    setProjects([projectObj, ...projects]);
    setTitle("");
    setClientName("");
    setAmount("");
    setDeadline("");
    setStatus("Pending");
  };

  const result = projects.reduce(
    (total, e) => {
      e.Status === "Pending"
        ? (total.pending += 1)
        : e.Status === "In Progress"
          ? (total.inprogress += 1)
          : total;
      return total;
    },
    {
      pending: 0,
      inprogress: 0,
    },
  );

  useEffect(() => {
    localStorage.setItem("project", JSON.stringify(projects));
  }, [projects]);

 

  return (
    <>
      <div className="flex flex-wrap md:px-15 md:py-2 py-2 px-2">
        <Navbar isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      </div>
      <div className="min-h-screen w-full bg-[#F5F5F5] flex flex-col sm:px-11 md:px-15 px-3 gap-10 overflow-x-hidden">
        {/* <div> */}
        <SubHeadings />
        {/* </div> */}

        <div className="gap-5 grid grid-cols-1 sm:grid-cols-3">
          <StatsCards
            title={"Total Earnings"}
            detail={"From completed work"}
            data={projects.reduce((total, e) => {
              return e.Status === "Completed"
                ? total + Number(e.Amount) || 0
                : total;
            }, 0)}
          />

          <StatsCards
            title={"Pending Payments"}
            detail={"Awaiting Payment"}
            data={projects.reduce((total, e) => {
              return e.Status === "Pending" || e.Status === "In Progress"
                ? (total += Number(e.Amount))
                : total;
            }, 0)}
          />
          <StatsCards
            title={"Active Projects"}
            detail={`${result.pending} in pending and ${result.inprogress} in progress`}
            data={projects.reduce((total, e) => {
              return e.Status === "Pending" || e.Status === "In Progress"
                ? (total += Number(1))
                : total;
            }, 0)}
          />
        </div>
        {/* <div> */}
        <ProjectFilter
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          projects={projects}
          userQuery={userQuery}
          setUserQuery={setUserQuery}
        />
        {/* </div> */}

        {isModalOpen ? (
          <AddProjectModal
            title={title}
            setTitle={setTitle}
            clientName={clientName}
            setClientName={setClientName}
            amount={amount}
            setAmount={setAmount}
            deadline={deadline}
            setDeadline={setDeadline}
            status={status}
            setStatus={setStatus}
            setIsModalOpen={setIsModalOpen}
            CreateProject={CreateProject}
            setEditData={setEditData}
            editData={editData}
            projects={projects}
            setProjects={setProjects}
          />
        ) : null}

        <ProjectsTable
          activeTab={activeTab}
          projects={projects}
          userQuery={userQuery}
          setProjects={setProjects}
          setEditData={setEditData}
          setIsModalOpen={setIsModalOpen}
        />
      </div>
    </>
  );
}

export default App;
