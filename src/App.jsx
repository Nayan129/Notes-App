import { useState } from "react";

const App = () => {
  {
    /*here we define our all states */
  }
  const [note, setNote] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  {
    /* this is for form submition stop event and functionalities after submition */
  }
  function submitForm(e) {
    e.preventDefault();

    const allTasks = [...task];
    allTasks.push({ note, details });
    setTask(allTasks);
    // console.log(allTasks);

    setNote("");
    setDetails("");
  }

  {
    /*this is for deleting specific note base on its index*/
  }
  function deleteNote(idx) {
    const deleteTask = [...task];
    deleteTask.splice(idx, 1);
    setTask(deleteTask);
    // console.log(task[1]);
  }

  return (
    <div className="bg-black text-white min-h-screen flex flex-col lg:flex-row">
      {/* Left Input Section */}
      <div className="w-full lg:w-1/2 flex flex-col items-center p-8">
        <h1 className="font-semibold text-3xl lg:text-4xl mb-4">Add Note</h1>

        <form
          onSubmit={submitForm}
          className="w-full flex flex-col items-center gap-4"
        >
          <input
            className="border w-[80%] h-10 px-3 rounded-md bg-white/10 text-white placeholder-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
            type="text"
            placeholder="Enter Note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <textarea
            className="border w-[80%] h-32 px-3 py-2 rounded-md bg-white/10 text-white placeholder-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
            placeholder="Enter Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button className="px-6 py-2 bg-red-600 rounded-full text-lg font-bold hover:bg-red-700 active:scale-95 transition">
            Add Note
          </button>
        </form>
      </div>

      {/* Notes Display Section */}
      <div className="w-full lg:w-1/2 p-8">
        <h1 className="text-3xl lg:text-4xl font-semibold">Recent Notes</h1>

        <div className="mt-5 flex flex-wrap gap-3 overflow-y-auto max-h-[75vh] scrollbar-thin scrollbar-thumb-gray-400">
          {task.length === 0 && (
            <p className="text-gray-400 mt-4">No notes yet...</p>
          )}

          {task.map((dets, idx) => (
            <div
              key={idx}
              className="h-48 w-36 sm:w-40 rounded-lg bg-white/90 text-black font-semibold flex flex-col justify-between p-4 shadow-md bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://cdn.pixabay.com/photo/2013/07/13/11/55/notes-158958_960_720.png')",
              }}
            >
              <div className="overflow-hidden">
                <h3 className="text-lg font-bold truncate">{dets.note}</h3>
                <p className="text-xs text-gray-700 overflow-hidden line-clamp-4">
                  {dets.details}
                </p>
              </div>

              <button
                onClick={() => deleteNote(idx)}
                className="bg-red-600 text-white py-1 rounded-full font-bold text-sm hover:bg-red-700 active:scale-95 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
