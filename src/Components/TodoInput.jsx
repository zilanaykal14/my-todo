import React from 'react';

const TodoInput = ({ inputValue, setInputValue, addTodo }) => {
  return (
    <div className="flex gap-0 bg-[#1e293b] p-2 rounded-2xl shadow-inner border border-slate-700">
      <input 
        type="text" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Yeni bir görev ekle..." 
        className="flex-1 bg-transparent border-none p-4 text-white outline-none placeholder:text-slate-500 font-medium"
      />
      <button 
        onClick={addTodo}
        className="bg-[#0284c7] hover:bg-[#0ea5e9] text-white px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all active:scale-95"
      >
        EKLE
      </button>
    </div>
  );
};

export default TodoInput;