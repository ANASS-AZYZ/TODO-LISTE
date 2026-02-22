import { useDispatch,useSelector } from "react-redux";
import { addTask,deleteTask } from "./todoSlice";
import { useState,useRef } from "react";


export default function Todo(){
    const fileRef = useRef(null);
    const [user, setUsers]=useState({
        nom:'',
        prenom:'',
        age:null,
        dateNaissance:'',
        image:null
    })

    const handlechange = (e) =>{
        const {name,value,files}=e.target;
        setUsers({
            ...user,
            [name]:files?files[0]:value
        });

    }
    const tasks=useSelector((state)=>state.todo.tasks);
    const dispatch=useDispatch()

    return(
        <div className="container-fluid mt-4">
            <div className="card p-3 mb-2">
                <h2>TODO-LISTE </h2>
                <input className="form-control mb-2"
                    type="text"
                    name="nom"
                    value={user.nom}
                    placeholder="Nom"
                    onChange={handlechange}
                /> <br />
                <input className="form-control mb-2"
                    type="text"
                    name="prenom"
                    value={user.prenom}
                    placeholder="Prenom"
                    onChange={handlechange}
                /> <br />
                <input className="form-control mb-2"
                    type="number"
                    name="age"
                    value={user.age}
                    placeholder="Age"
                    onChange={handlechange}
                /> <br />
                <input className="form-control mb-2"
                    type="date"
                    name="dateNaissance"
                    value={user.dateNaissance}
                    onChange={handlechange}
                /> <br />
                <input className="form-control mb-2"
                    type="file"
                    name="image"
                    ref={fileRef}
                    onChange={handlechange}
                /> <br />
                <button className="btn btn-primary" onClick={()=>{
                    dispatch(addTask(user));
                    setUsers({
                        nom:'',
                        prenom:'',
                        age:'',
                        dateNaissance:'',
                        image:null
                    })
                    if (fileRef.current) {
                        fileRef.current.value = null;
                    }
                    
                }}>
                    Add
                </button>
            </div>
            <div className="row">
                {tasks.map((t,index)=>(
                    <div className="col-md-4" key={index}>
                        <div className="card p-3 mb-3">
                            {t.image &&(
                                <img src={URL.createObjectURL(t.image)}
                                    className="card-img-top"
                                    height={'auto'}
                                    style={{objectFit:'cover'}}
                                />
                            )}
                            <div className="card-body">
                                <h5>{t.nom} {t.prenom}</h5>
                                <p>Age : {t.age}</p>
                                <p>Date : {t.dateNaissance}</p>
                                <button className="btn btn-primary" onClick={()=>dispatch(deleteTask(index))}>
                                    Delete
                                </button>
                                
                            </div>
                            
                        </div>

                    </div>
                ))}

            </div>
        </div>
    )
}
































