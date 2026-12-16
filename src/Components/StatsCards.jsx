function StatsCards(props) {
  return (
    <div className="flex flex-col rounded-lg bg-white md:p-4 p-3 border-2 border-[#e2e2e2] justify-between sm:min-h-40 min-h-20 lg:min-h-35 xl:min-h-40 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300">
      <p  className="text-[#151A2D] font-[550] min-[320px]:text-[18px] sm:text-lg text-sm">{props.title}</p>
      <p className="font-[650] sm:text-3xl text-[22px] ">{Number(props.data)}</p>
      <p className="font-[450] text-[#556176] sm:text-[15px] text-[12px] min-[320px]:text-[15px]">{props.detail}</p>
    </div>
  );
}

export default StatsCards