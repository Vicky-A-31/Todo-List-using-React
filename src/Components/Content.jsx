import React, { useState } from 'react'
import { use } from 'react';
import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdSaveAlt } from "react-icons/md";
import { IoAddCircleOutline } from "react-icons/io5";


function Content() {

    // initial list items
    const [items, setItems] = useState(
        [
            {id: 1, label: "HTML and CSS", checked: false},
            {id: 2, label: "JavaScript", checked: false},
            {id: 3, label: "React Js", checked: false}
        ]);

    // input control 
    const [input, setInput] = useState("");

    // check box management
    function handleChecked(id) {
        let newListItems = items.map((item) => 
            { return (item.id == id) ? { ...item, checked : !item.checked} : item }
        );

        setItems(newListItems);
    }

    // edit option 
    const [editingMode, setEditingMode] = useState(false);
    const [editableId, setEditableid] = useState(0);

    // edit option management
    function handleEdit(id) {
        setEditingMode(true);
        setEditableid(id);
        let editableItem =  items.find((item) => item.id == id);
        setInput(editableItem.label);
    }

    // delete option management
    function handleDelete(id) {
        const deleteItem = items.find((item) => item.id == id);
        if(deleteItem.checked) {
            const newListItems = items.filter((item) => item.id !== id);
            const newItems = newListItems.map((item,index) => {
                return {...item, id:index+1}
            });
            
            alert("Item deleted 😊");
            setItems(newItems);
            setInput("");
            setEditingMode(false);
        } else {
            alert("⚠️Please ✅tick before delete.")
        }
    }

    // add or update management
    function handleAddorSave() {
        // update 
        if(editingMode) {
            const newListItems = items.map((item) => {
                return item.id == editableId ? {...item, label:input.trim()} : item
            })
            
            alert("Item saved ✅");
            setItems(newListItems);
            setInput("");
            setEditingMode(false);
        } 
        // add
        else {
            if(input.trim() !== "") {
                alert("Item added 😊");
                setItems( [ ...items, {id: items.length+1, label: input.trim(), checked: false} ]);
                setInput("");
            }
        }
    }

  return (
    <>
    <main>
        <div id='add-item'>
            <input type="text" placeholder='Add new item' value={input} onChange={(e)=> setInput(e.target.value)} />
            <button onClick={handleAddorSave}> {editingMode ? "Save" : "Add"} { editingMode ? <MdSaveAlt /> : <IoAddCircleOutline /> } </button>
        </div>
        <ul>
            {
                items.map((item) => {
                    return (
                    <li key={item.id}>
                        <input type="checkbox" checked={item.checked} onChange={()=> handleChecked(item.id)} />
                        <label>{item.label}</label>
                        <FaEdit id='edit' role='button' tabIndex={0} onClick={() => handleEdit(item.id)} />
                        <FaTrashAlt id='delete' role='button' tabIndex={0} onClick={() => handleDelete(item.id)} />
                    </li> )
                })
            }
        </ul>
    </main>
    </>
  )
}

export default Content