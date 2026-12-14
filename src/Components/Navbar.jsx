function Navbar(props) {
  return (
    <header className="flex w-full justify-between bg-white align-middle">
     <h1 className="text-1xl sm:text-2xl flex items-center font-medium">ClientFlow CRM</h1>
     <button
     onClick={() => {props.setIsModalOpen(true)}}
     className="bg-[#4F46E5] p-1 sm:p-2 rounded-lg text-white sm:text-base text-sm cursor-pointer"
     >+  Add Project</button>
    </header>
  );
}

export default Navbar