import { useState } from 'react'

function Home() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  
  // DÜZENLEME İÇİN GEREKLİ STATE'LER
  const [isEditing, setIsEditing] = useState(null); // Hangi ID düzenleniyor?
  const [editValue, setEditValue] = useState("");   // Düzenlenen yeni yazı

  const colors = ['bg-blue', 'bg-purple', 'bg-pink', 'bg-green', 'bg-orange'];

  const addTodo = () => {
    if (inputValue.trim() !== "") {
      const newTodo = { 
        id: Date.now(), 
        text: inputValue, 
        completed: false,
        color: colors[todos.length % colors.length] 
      };
      setTodos([...todos, newTodo]);
      setInputValue("");
    }
  };

  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? {...t, completed: !t.completed} : t));

  // GÜNCELLEMEYİ KAYDETME FONKSİYONU
  const saveEdit = (id) => {
    setTodos(todos.map(t => t.id === id ? {...t, text: editValue} : t));
    setIsEditing(null); // Düzenleme modundan çık
    setEditValue("");
  };

  return (
    <div className="container">
      <h1>GÖREV <span>LİSTEM</span></h1>
      
      <div className="input-container">
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Yeni bir görev ekle..." 
        />
        <button onClick={addTodo}>EKLE</button>
      </div>

      <div className="todo-grid">
        {todos.map((todo) => (
          <div key={todo.id} className={`todo-card ${todo.color}`}>
            <div>
              <div className="status-badge">{todo.completed ? 'TAMAMLANDI' : 'SIRADA'}</div>
              
              {/* DÜZENLEME MODU KONTROLÜ */}
              {isEditing === todo.id ? (
                <div style={{display: 'flex', gap: '10px', flexDirection: 'column'}}>
                  <input 
                    style={{background: 'white', color: 'black', borderRadius: '10px', padding: '10px', border: 'none'}}
                    value={editValue} 
                    onChange={(e) => setEditValue(e.target.value)} 
                  />
                  <button className="btn-action" style={{background: 'white', color: 'black', padding: '5px', borderRadius: '5px'}} onClick={() => saveEdit(todo.id)}>KAYDET</button>
                </div>
              ) : (
                <div className={`todo-text ${todo.completed ? 'completed' : ''}`}>{todo.text}</div>
              )}
            </div>
            
            <div className="card-footer">
              {/* DÜZENLE BUTONUNA BASINCA DÜZENLEME MODUNU AÇ */}
              <button className="btn-action" onClick={() => { setIsEditing(todo.id); setEditValue(todo.text); }}>DÜZENLE</button>
              <button className="btn-action" onClick={() => deleteTodo(todo.id)}>SİL</button>
              {!todo.completed && (
                <button className="btn-action btn-complete" onClick={() => toggleTodo(todo.id)}>TAMAMLA</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Home;