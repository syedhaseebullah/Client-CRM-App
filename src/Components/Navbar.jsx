function Navbar(props) {
  return (
    <header className="flex w-full justify-between bg-white align-middle">
     <h1 className="text-1xl sm:text-2xl flex items-center font-medium">ClientFlow CRM</h1>
     <button
     onClick={() => {props.setIsModalOpen(true)}}
     className="bg-[#4F46E5] p-1 sm:p-2 rounded-lg text-white sm:text-base text-sm cursor-pointer transition-all duration-200 ease-out
hover:shadow-md hover:-translate-y-0.5
active:scale- hover:bg-[#4940D0]

active:scale-95"
     >+  Add Project</button>
    </header>
  );
}

export default Navbar