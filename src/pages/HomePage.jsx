import { useEffect, useState } from "react";
import CardNote from "../components/CardNote";
import axios from "axios";
import formatData from "../utils/FormatDate";

const apiURL =  import.meta.env.VITE_API_URL;

const HomePage = () => {
  //los "[]" significa que inician como un arrray vacio
  const [notes, setNotes] = useState([]);
  // "true" significa que iniciara con ese valor
  const[loading, setLoading]= useState(true);
  //funcion que se llamara cada vez que se monte el componente
  useEffect(() => {
    const fetchData = async () => {
      try {
        // response en un objeto que tiene la propiedad {data}, que almacena cada una de las notas
        const response = await axios.get(`${apiURL}/api/note`);
        setNotes(response.data.note);
        setLoading(false);
        console.log(response);

      } catch (error) {
        console.error(error);
      }
    };
    fetchData()
  }, []);

if (loading) return <span>Cargando...</span>


  return (
    <div className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] gap-4 xl:grid-cols-[repeat(auto-fit,_minmax(350px,_1fr))]">
      {notes.map(note => ( 
        <CardNote key={note._id}
        title ={note.title}
        description={note.description}
        id={note._id}
        date = {formatData(note.createdAt)}
        /> 
        
      ))}
    </div>
  );
};

export default HomePage;
