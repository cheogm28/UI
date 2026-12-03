import { useOptimistic, useState, useTransition } from "react";
import './App.css';

interface Comment {
  id: number;
  text: string;
  optimistic?: boolean;
}
let lastId = 2;


function App() {
  const [comments, setComments] = useState<Comment[]>([
    { id: 0, text: '¡Great' },
    { id: 1, text: 'Love it 🧡' },
  ]);


  const [optimistic, addOptimistic] = useOptimistic(comments, (current, newItem: Comment): Comment[] => {

    return [newItem, ...current];
  });

  const [isPending, setTransaction] = useTransition();


  const handleAddComment = async (form: FormData) => {

    const message = form.get('post-message') as string;
    const Id = ++lastId;
    const newComment = { id: Id, text: message, optimistic: true }

    addOptimistic(newComment);

    const response = await new Promise((resolve) => {
      setTimeout(resolve, 3000);
      resolve(Math.floor(Math.random() * (2 - 1 + 1)) + 1 >1);

    });
    console.log(response);
    if (!response) {
      console.log('ERROR')
    }
    /// it is like a background task in fast API
    setTransaction(() => {
      console.log(response);
      if (response) {
        console.log("hola mundo");
      }
      setComments((prev) => [{ id: Id, text: message }, ...prev]);
    });

  };

  const resolve = () => {
    console.log('message saved!!! in BE');
  }

  return (
    <div className="bg-slate-700 h-screen flex flex-col items-center justify-center">
      {/* Post de ejemplo */}
      <div className="flex flex-col items-center justify-center bg-gray-300 rounded-t-3xl p-4 w-[500px]">
        <img
          src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=500&h=500&fit=crop"
          alt="Instagrom"
          className="object-cover rounded-xl mb-4"
        />
        <p className="text-black font-bold mb-4">
          Hello check this out.
        </p>
      </div>

      {/* Comentarios */}
      <ul className="flex flex-col items-start justify-center bg-gray-300 w-[500px] p-4">
        {optimistic.map((comment) => (
          <li key={comment.id} className="flex items-center gap-2 mb-2">
            <div className="bg-blue-500 rounded-full w-10 h-10 flex items-center justify-center">
              <span className="text-white text-center">A</span>
            </div>
            <p className="text-black">{comment.text}</p>
            {comment.optimistic && (
              <span className="text-gray-500 text-sm">Sending... </span>
            )}
          </li>
        ))}
      </ul>

      <form
        action={handleAddComment}
        className="flex flex-col items-center justify-center bg-gray-300 w-[500px] rounded-b-3xl p-4"
      >
        <input
          type="text"
          name="post-message"
          placeholder="write a comment"
          required
          className="w-full p-2 rounded-md mb-2 text-black bg-white"
        />
        <button
          type="submit"
          disabled={false}
          className="bg-blue-500 text-white p-2 rounded-md w-full"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default App
