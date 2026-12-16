function ProjectFilter(props) {
  const tabs = ["All", "Pending", "In Progress", "Completed"];
  return (
    <div className="flex gap-5 sm:gap-8 md:gap-10 items-end justify-between flex-wrap">
      <div className="flex gap-2 min-[320px]:gap-5 w-full sm:w-auto items-center flex-wrap">
        <p className="font-bold text-2xl">Projects</p>
        <p className="font-bold p-1 bg-[#E8EAF2] text-[#556176]">
          {props.projects.length}
        </p>
        <input
          value={props.userQuery}
          type="text"
          placeholder="🔍 Search by client or project"
          className="outline-none text-[#556176] bg-white rounded-lg border-2 border-[#c5c5c5] w-full sm:max-w-xs md:max-w-sm px-3 py-1.5 sm:py-2 text-sm "
          onChange={(e) => {
            props.setUserQuery(e.target.value);
          }}
        />
      </div>

  <div className="grid w-full min-w-0 bg-[#E9EBF1] rounded-2xl grid-cols-2 min-[300px]:grid-cols-4 sm:w-auto text-[13px] min-[300px]:text-[11px] min-[380px]:text-[14px] sm:text-[16px] p-1.5 min-[380px]:px-2 py-2 sm:p-2 gap-1.5 min-[300px]:gap-0 min-[380px]:gap-2.5 sm:gap-2">
  {tabs.map((e) => {
    return (
      <button
        className={`w-full text-center py-1 px-1 sm:py-1 sm:px-4 rounded-2xl transition-all duration-200 cursor-pointer ${props.activeTab === e ? "bg-[#4F46E5] text-white" : "text-[#47546B] hover:text-slate-900 hover:bg-white/60"}`}
        key={e}
        onClick={() => props.setActiveTab(e)}
      >
        {e}
      </button>
    );
  })}
</div>
    </div>
  );
}

export default ProjectFilter;
