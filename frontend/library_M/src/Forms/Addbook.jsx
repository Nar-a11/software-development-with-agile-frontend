import { useState, useRef } from 'react';
import styles from './addbook.module.css';

const Addbook = () => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    isbn: '',
    available_copies: '',
    tags: '',
    description: '',      
    cover_image: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, cover_image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const copies = Number(formData.available_copies);
    if (isNaN(copies) || copies < 0) {
      alert('Available copies must be a non-negative number.');
      return;
    }

    const data = new FormData();
    data.append('title', formData.title);
    data.append('author', formData.author);
    data.append('category', formData.category);
    data.append('isbn', formData.isbn);
    data.append('available_copies', copies);
    data.append('tags', formData.tags);
    data.append('description', formData.description); 
    if (formData.cover_image) {
      data.append('cover_image', formData.cover_image);
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/books/', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        alert('Book added successfully!');
        setFormData({
          title: '',
          author: '',
          category: '',
          isbn: '',
          available_copies: '',
          tags: '',
          description: '',
          cover_image: null,
        });
        setPreview(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        const errorText = await response.text();
        console.error('Server error:', errorText);
        alert('Failed to add book. Please check your input and try again.');
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className={styles.container}>
      <h2>Add a New Book</h2>

      <form className={styles.form} onSubmit={handleSubmit} encType="multipart/form-data">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="author">Author</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
        />

        <label htmlFor="category">Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
        />

        <label htmlFor="isbn">ISBN</label>
        <input
          type="text"
          name="isbn"
          value={formData.isbn}
          onChange={handleChange}
        />

        <label htmlFor="available_copies">Available Copies</label>
        <input
          type="number"
          name="available_copies"
          value={formData.available_copies}
          onChange={handleChange}
          min="0"
          required
        />

        <label htmlFor="tags">Tags</label>
        <input
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="e.g. magic, fantasy"
        />

        <label htmlFor="description">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          placeholder="Enter book description"
        />

        <label htmlFor="cover_image">Cover Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          ref={fileInputRef}
        />

        {preview && (
          <div className={styles.preview}>
            <img src={preview} alt="Preview" />
          </div>
        )}

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
};

export default Addbook;