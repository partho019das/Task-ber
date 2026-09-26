export default function Addtask({ onClose }) {
  return (
    <>
      {/* 1. Backdrop overlay-তে ক্লিক করলে বন্ধ হবে */}
      <div 
        onClick={onClose}
        className="bg-black/70 fixed inset-0 z-40 backdrop-blur-sm cursor-pointer"
      ></div>

      <form
        className="fixed top-1/2 left-1/2 z-50 w-full max-w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#FEFBFB]/[36%] bg-[#191D26] p-9 max-md:px-4 lg:p-11 relative"
      >
        {/* 2. Top-Right Close Button (X) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold p-2"
        >
          ✕
        </button>

        <h2 className="mb-9 text-center text-2xl font-bold text-white lg:mb-11 lg:text-[28px]">
          Add New Task
        </h2>

        {/* Title */}
        <div className="space-y-2 lg:space-y-3 mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-[#F4F5F6]">
            Title
          </label>
          <input
            className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            name="title"
            id="title"
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-2 lg:space-y-3 mb-4">
          <label htmlFor="description" className="block text-sm font-medium text-[#F4F5F6]">
            Description
          </label>
          <textarea
            className="block min-h-[120px] w-full rounded-md bg-[#2D323F] px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="description"
            id="description"
            required
          ></textarea>
        </div>

        {/* Grid for Tags & Priority */}
        <div className="grid-cols-2 gap-8 md:grid mb-4">
          {/* Tags */}
          <div className="space-y-2 lg:space-y-3 max-md:mb-4">
            <label htmlFor="tags" className="block text-sm font-medium text-[#F4F5F6]">
              Tags
            </label>
            <input
              className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              name="tags"
              id="tags"
              placeholder="react, web, js"
              required
            />
          </div>

          {/* Priority */}
          <div className="space-y-2 lg:space-y-3">
            <label htmlFor="priority" className="block text-sm font-medium text-[#F4F5F6]">
              Priority
            </label>
            <select
              className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="priority"
              id="priority"
              required
            >
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="w-1/3 rounded bg-red-600/80 hover:bg-red-600 px-4 py-2.5 font-semibold text-white transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-2/3 rounded bg-blue-600 px-4 py-2.5 font-semibold text-white transition-all hover:bg-blue-700"
          >
            Create New Task
          </button>
        </div>
      </form>
    </>
  );
}