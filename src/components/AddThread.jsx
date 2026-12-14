import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { asyncAddThread } from '../states/threads/action';
import { useNavigate } from 'react-router-dom';

function AddThread() {

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [body, setBody] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onAddThread = async (event) => {
    event.preventDefault();

    if (!title.trim() || !category.trim() || !body.trim()) return;

    dispatch(asyncAddThread({
      title: title.trim(),
      category: category.trim(),
      body: body.trim(),
    }));

    setTitle('');
    setCategory('');
    setBody('');
    navigate('/');
  };
  return (
    <section className="add-thread-section">
      <h2>Create a Thread</h2>

      <form className="add-thread-form" onSubmit={onAddThread}>
        <div className="form-group">
          <label htmlFor="thread-title">Judul</label>
          <input
            id="thread-title"
            type="text"
            placeholder="Enter thread title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="thread-category">Kategori</label>
          <input
            id="thread-category"
            type="text"
            placeholder="Enter category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="thread-body">Body</label>
          <textarea
            id="thread-body"
            placeholder="What's on your mind?"
            rows={5}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            required
          />
        </div>

        <button type="submit">Post Thread</button>
      </form>
    </section>
  );
}
export default AddThread;