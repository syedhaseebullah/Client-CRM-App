function ProjectsTable(props) {
  return (
    <>
    <div className="bg-white rounded-xl border border-gray-200 hidden md:grid">
      {/* Table Header */}
      <div className="grid grid-cols-6 gap-4 p-4 border-b border-[#dfdfdf] text-xs font-semibold text-gray-500 bg-[#FAFBFD]">
        <div className="col-span-2">Client / Project</div>
        <div>Amount</div>
        <div>Deadline</div>
        <div>Status</div>
        <div className="text-right">Actions</div>
      </div>

      {props.projects.filter(
          (e) =>
            (props.activeTab === "All" || e.Status === props.activeTab) &&
            (e.Title || e.ClientName).toLowerCase().includes(props.userQuery.toLowerCase())).map((e) => {
          return (
            <div
              key={e.Id}
              className="grid grid-cols-6 gap-4 p-4 items-center border-b border-[#dfdfdf] "
            >
              <div className="col-span-2">
                <p className="font-[550]">{e.Title} </p>
                <p className="text-[13px] text-[#949699]">{e.ClientName}</p>
              </div>
              <div className="font-[550]">{e.Amount}</div>
              <div className="text-[#556176]">{e.Deadline}</div>
              <div className={`" w-fit px-2 py-1 rounded-2xl font-[550] text-[13px] flex items-center" ${e.Status === "Pending" ? "bg-[#FFF1CE] text-[#83540F]" : e.Status === "In Progress" ? "bg-[#E8F1FF] text-[#234D9D]" : "bg-[#E3F5EC] text-[#166241]"}`}>{e.Status}</div>
              <div className="flex justify-end gap-4">
                <button
                className="p-2 rounded-lg bg-slate-100 hover:bg-indigo-100 transition-all duration-150 cursor-pointer "
                  onClick={() => {
                    props.setEditData(e);
                    props.setIsModalOpen(true);
                  }}
                ><i className="bx bx-pencil text-slate-600 text-lg"></i>
                </button>
                <button
                className="p-2 rounded-lg bg-red-50 hover:bg-red-100 transition-all duration-150 cursor-pointer"
                  onClick={() =>
                  window.confirm(`Are you sure you want to delete "${e.Title}" (${e.ClientName})? This action cannot be undone.`) ?  props.setProjects(props.projects.filter((item) => item.Id !== e.Id)) : props.projects 
                 }
                ><i className="bx bx-trash text-red-500 text-lg"></i>
                </button>
              </div>
            </div>
          );
        })}
       <div className="bg-[#FAFBFD] text-gray-500 p-3 text-[13px]">
        Showing {props.projects.length} Projects
      </div>
    </div>

                          {/* Mobile Card */}

      {props.projects.filter(
  (e) =>
    (props.activeTab === "All" || e.Status === props.activeTab) &&
    (e.Title || e.ClientName).toLowerCase().includes(props.userQuery.toLowerCase())).map((e) => {
  return (
    <div key={e.Id} className="flex justify-center md:hidden px-3 py-5 bg-[#FAFBFD]">
        <div
          className="flex flex-col gap-3.5 p-4 items-start bg-white rounded-xl border border-gray-200 shadow-xs hover:border-[#4F46E5]/30 transition-colors w-full max-w-92.5">
        
          <div className="flex justify-between gap-2 border-b border-gray-100 w-full items-start pb-3">
            <div className="flex flex-col min-w-0">
              <p className="font-semibold text-[#151A2D] leading-snug">{e.Title} </p>
              <p className="text-[13px] text-[#556176] mt-0.5">{e.ClientName}</p>
            </div>
            <p className={`px-2.5 py-0.5 rounded-full font-semibold text-xs flex items-center shrink-0 ${e.Status === "Pending" ? "bg-[#FFF1CE] text-[#83540F]" : e.Status === "In Progress" ? "bg-[#E8F1FF] text-[#234D9D]" : "bg-[#E3F5EC] text-[#166241]"}`}>{e.Status}</p>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                className="p-1.5 rounded-lg bg-[#EEF2FF]/70 hover:bg-[#EEF2FF] text-[#4F46E5] transition-colors cursor-pointer"
                onClick={() => {
                  props.setEditData(e);
                  props.setIsModalOpen(true);
                }}
              ><i className="bx bx-pencil text-base"></i>
              </button>
              <button
                className="p-1.5 rounded-lg bg-red-50/80 hover:bg-red-100 text-red-500 transition-colors cursor-pointer"
                onClick={() =>
                  window.confirm(`Are you sure you want to delete "${e.Title}" (${e.ClientName})? This action cannot be undone.`) ?  props.setProjects(props.projects.filter((item) => item.Id !== e.Id)) : props.projects 
                 }
              ><i className="bx bx-trash text-base"></i>
              </button>
            </div>
          </div>

          <div className="flex justify-between w-full pt-0.5">
            <div className="flex flex-col">
              <p className="text-[#536078] text-xs font-medium">Project Amount</p>
              <p className="text-[#151A2D] font-semibold text-sm mt-0.5">{e.Amount}</p>
            </div>
            <div className="flex flex-col text-right">
              <p className="text-[#536078] text-xs font-medium">Deadline</p>
              <p className="text-[#151A2D] font-medium text-sm mt-0.5">{e.Deadline}</p>
            </div>
          </div>
          
        </div>
    </div>
  );
})}
</>
  );
}

export default ProjectsTable;
