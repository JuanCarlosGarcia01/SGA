import { ListaMaterias } from "../components/ListaMaterias"
import { useState } from "react"
import FormularioMateria from "../components/FormularioMateria"
import { useAuth } from "../context/useAuth"

export default function Materias() {
const [actualizar, setActualizar] = useState(0)
const [materiaEditar, setMateriaEditar] = useState(null)
const { usuario } = useAuth()

function materiaCreada() {
  setActualizar(valor => valor + 1)
  setMateriaEditar(null)
}

function seleccionarMateria(materia) {
  setMateriaEditar(materia)
}

return (
   <>
   {usuario?.rol === "admin" && (
   <FormularioMateria key={materiaEditar?.codigo ?? "nuevo"}
   onMateriaCreada={materiaCreada}
   materiaEditar={materiaEditar}
   onCancelar={() => setMateriaEditar(null)}
   />
   )}
   <ListaMaterias 
   actualizar={actualizar} 
   onMateriaCreada={materiaCreada}
   onEditarMateria={seleccionarMateria} 
   /> 
  </>
  )
}
