
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

function AddProjectModal(props) {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const isClosing = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        overlayRef.current,
        { autoAlpha: 0, backdropFilter: "blur(0px)" },
        {
          autoAlpha: 1,
          backdropFilter: "blur(6px)",
          duration: 0.2,
          ease: "power2.out",
        }
      );

      tl.fromTo(
        modalRef.current,
        {
          autoAlpha: 0,
          scale: 0.65,
          y: 100,
          rotationX: -18,
          transformPerspective: 1000,
        },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          rotationX: 0,
          duration: 0.4,
          ease: "elastic.out(1, 0.65)",
        },
        "-=0.15"
      );

      tl.fromTo(
        modalRef.current.querySelectorAll("[data-modal-item]"),
        {
          autoAlpha: 0,
          y: 25,
          filter: "blur(6px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.5,
          stagger: 0.07,
          ease: "power3.out",
        },
        "-=0.4"
      );
    });

    return () => ctx.revert();
  }, []);

  const closeModal = () => {
    if (isClosing.current) return;

    isClosing.current = true;

    gsap.timeline({
      onComplete: () => {
        props.setIsModalOpen(false);
        props.setEditData(null);
      },
    })
      .to(modalRef.current, {
        scale: 0.8,
        y: 50,
        rotationX: 10,
        autoAlpha: 0,
        duration: 0.3,
        ease: "power3.in",
      })
      .to(
        overlayRef.current,
        {
          autoAlpha: 0,
          duration: 0.3,
          ease: "power2.in",
        },
        "-=0.15"
      );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (props.editData) {
      props.setProjects(
        props.projects.map((item) =>
          item.Id === props.editData.Id
            ? { ...item, ...props.editData }
            : item
        )
      );
    } else {
      props.CreateProject();
    }

    closeModal();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 overflow-y-auto"
    >
      <div
        ref={modalRef}
        className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-4 sm:p-6 relative my-auto"
      >

        {/* Header */}
        <div data-modal-item className="flex justify-between items-start gap-3 border-b pb-3 sm:pb-4 mb-4 sm:mb-5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 sm:p-2.5 bg-[#EEF2FF] text-[#4F46E5] rounded-xl font-bold shrink-0">
              {props.editData ? "↻" : "+"}
            </div>

            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {props.editData ? "Edit Project" : "Add New Project"}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Enter the client, scope, and billing details for this project.
              </p>
            </div>
          </div>

          <button
            onClick={closeModal}
            className="w-8 h-8 shrink-0 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">

          <div data-modal-item className="flex justify-between items-center gap-2 text-xs text-gray-400 font-medium">
            <span>Project details</span>
            <span>* Required fields</span>
          </div>

          {/* Row 1 */}
          <div data-modal-item className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Project name <span className="text-red-500">*</span>
              </label>

              <input
                value={props.editData ? props.editData.Title : props.title}
                required
                type="text"
                placeholder="e.g. Brand identity refresh"
                className="w-full p-2 sm:p-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#4F46E5] text-gray-800 bg-white"
                onChange={(e) =>
                  props.editData
                    ? props.setEditData({ ...props.editData, Title: e.target.value })
                    : props.setTitle(e.target.value)
                }
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Client name <span className="text-red-500">*</span>
              </label>

              <input
                value={props.editData ? props.editData.ClientName : props.clientName}
                required
                type="text"
                placeholder="e.g. Studio North"
                className="w-full p-2 sm:p-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#4F46E5] text-gray-800 bg-white"
                onChange={(e) =>
                  props.editData
                    ? props.setEditData({ ...props.editData, ClientName: e.target.value })
                    : props.setClientName(e.target.value)
                }
              />
            </div>
          </div>

          {/* Row 2 */}
          <div data-modal-item className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Project amount <span className="text-red-500">*</span>
              </label>

              <div className="relative flex items-center">
                <span className="absolute left-3 text-gray-400 text-sm">$</span>

                <input
                  value={props.editData ? props.editData.Amount : props.amount}
                  required
                  type="number"
                  placeholder="0.00"
                  className="w-full pl-7 pr-12 py-2 sm:py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#4F46E5] text-gray-800 bg-white"
                  onChange={(e) =>
                    props.editData
                      ? props.setEditData({ ...props.editData, Amount: e.target.value })
                      : props.setAmount(e.target.value)
                  }
                />

                <span className="absolute right-3 text-xs font-semibold text-gray-400">
                  USD
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Deadline <span className="text-red-500">*</span>
              </label>

              <input
                value={props.editData ? props.editData.Deadline : props.deadline}
                required
                type="date"
                className="w-full p-2 sm:p-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#4F46E5] text-gray-800 bg-white"
                onChange={(e) =>
                  props.editData
                    ? props.setEditData({ ...props.editData, Deadline: e.target.value })
                    : props.setDeadline(e.target.value)
                }
              />
            </div>
          </div>

          {/* Status */}
          <div data-modal-item>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Status
            </label>

            <select
              value={props.editData ? props.editData.Status : props.status}
              required
              className="w-full p-2 sm:p-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#4F46E5] text-gray-800 bg-white cursor-pointer"
              onChange={(e) =>
                props.editData
                  ? props.setEditData({ ...props.editData, Status: e.target.value })
                  : props.setStatus(e.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Footer */}
          <div data-modal-item className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3 pt-4 border-t mt-5 sm:mt-6">

            <button
              onClick={closeModal}
              type="button"
              className="w-full sm:w-auto justify-center px-5 py-2.5 border border-gray-300 hover:bg-gray-50 rounded-xl font-medium text-gray-700 transition-colors cursor-pointer text-sm flex items-center"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto justify-center px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl font-medium transition-colors shadow-sm cursor-pointer text-sm flex items-center gap-2"
            >
              {props.editData ? "Update Changes" : "+ Create Project"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProjectModal;