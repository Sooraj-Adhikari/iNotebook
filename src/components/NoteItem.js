import React from 'react'
import { useContext } from 'react';
import noteContext from '../context/notes/noteContext';


export default function NoteItem(props) {
  const context = useContext(noteContext);
  const {deleteNote}=context;

const {note,updateNote}=props;
  return (
    <div className='col-md-3'>
      <div className="card my-3">
  <div className="card-body">
    <h5 className="card-title">{note.title}</h5>
    <p className="card-text"> {note.description}</p>
  </div>
  <div className="flex container">
  <i className="fa-solid fa-trash-can mx-2" onClick={()=>{deleteNote(note._id);props.showAlert("Note deleted Successfully","success")}}></i>
  <i className="fa-solid fa-pen-to-square mx-2" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={()=>{updateNote(note)}}></i>
  </div>
</div>
    </div>
  )
}
