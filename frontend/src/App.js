import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    genre: "",
    username: "",
    comment: "",
  });

  const [songs, setSongs] = useState([]);
  const [sort, setSort] = useState("");

  const containerStyle = {
    maxWidth: "500px",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
    color: "#004d00",
    backgroundColor: "#e6f2e6",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0, 77, 0, 0.2)",
  };

  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #004d00",
    fontSize: "14px",
  };

  const buttonStyle = {
    backgroundColor: "#228B22",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/songs?sort=${sort}`);
        setSongs(res.data);
      } catch (err) {
        alert("Greška pri učitavanju pesama.");
      }
    };

    fetchSongs();
  }, [sort]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/songs", formData);
      alert("Pesma uspešno dodata!");
      setFormData({
        title: "",
        artist: "",
        genre: "",
        username: "",
        comment: "",
      });
      const res = await axios.get(`http://localhost:5000/songs?sort=${sort}`);
      setSongs(res.data);
    } catch (error) {
      alert("Greška pri dodavanju pesme.");
    }
  };

  return (
    <div style={containerStyle}>
      <h2>Dodaj pesmu</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="title"
          placeholder="Naslov pesme"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="text"
          name="artist"
          placeholder="Izvođač"
          value={formData.artist}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="text"
          name="genre"
          placeholder="Žanr"
          value={formData.genre}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="text"
          name="username"
          placeholder="Korisničko ime"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <textarea
          style={{ ...inputStyle, height: "60px" }}
          name="comment"
          placeholder="Komentar (opciono)"
          value={formData.comment}
          onChange={handleChange}
        />
        <button style={buttonStyle} type="submit">
          Pošalji
        </button>
      </form>

      <label htmlFor="sort">Sortiraj po: </label>
      <select
        id="sort"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        style={{ marginBottom: "10px", ...inputStyle }}
      >
        <option value="">Datum (najnovije)</option>
        <option value="genre">Žanr</option>
      </select>

      <h3>Lista pesama</h3>
      {songs.length === 0 ? (
        <p>Nema pesama još uvek.</p>
      ) : (
        <ul style={{ paddingLeft: 0, listStyle: "none" }}>
          {songs.map((song) => (
            <li
              key={song._id}
              style={{
                backgroundColor: "white",
                marginBottom: "10px",
                padding: "10px",
                borderRadius: "5px",
                boxShadow: "0 0 5px rgba(0, 77, 0, 0.1)",
              }}
            >
              <strong>{song.title}</strong> — {song.artist} ({song.genre})
              <br />
              Dodao: {song.username}
              <br />
              Komentar: {song.comment || "nema"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
