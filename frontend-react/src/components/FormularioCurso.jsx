import { useState } from "react";
import {
    Alert,
    Box,
    Button,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import API_URL from "../config/api";
import { useAuth } from "../context/useAuth";

const API_CURSOS = `${API_URL}/cursos`;

function FormularioCurso({ onCursoCreado, cursoEditar, onCancelar }) {

    const [formulario, setFormulario] = useState({
        codigo: String(cursoEditar?.codigo ?? ""),
        nombre: cursoEditar?.nombre ?? "",
        docente: cursoEditar?.docente ?? "",
        duracion: String(cursoEditar?.duracion ?? "")
    });

    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);
    const { token } = useAuth();

    function manejarCambio(e) {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    async function guardar(e) {
        e.preventDefault();
        setError("");
        setGuardando(true);

        const curso = {
            codigo: formulario.codigo.trim(),
            nombre: formulario.nombre.trim(),
            docente: formulario.docente.trim(),
            duracion: Number(formulario.duracion)
        };

        const editando = Boolean(cursoEditar);

        const url = editando
            ? `${API_CURSOS}/${encodeURIComponent(cursoEditar.codigo)}`
            : API_CURSOS;

        try {

            if (!token) {
                throw new Error(
                    "No hay una sesión activa. Volvé a iniciar sesión."
                );
            }

            if (!curso.codigo || !curso.nombre || !curso.docente) {
                throw new Error("Todos los campos son obligatorios");
            }

            if (!Number.isInteger(curso.duracion) || curso.duracion <= 0) {
                throw new Error(
                    "La duración debe ser un número entero mayor que cero"
                );
            }

            const respuesta = await fetch(url, {
                method: editando ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(curso)
            });

            if (!respuesta.ok) {

                const datos = await respuesta.json().catch(() => ({}));

                throw new Error(
                    datos.mensaje ||
                    `No se pudo guardar el curso. Estado HTTP: ${respuesta.status}`
                );
            }

            setFormulario({
                codigo: "",
                nombre: "",
                docente: "",
                duracion: ""
            });

            onCursoCreado();

        } catch (error) {

            console.error("Error al guardar:", error);

            setError(
                error.message || "No se pudo conectar con el servidor"
            );

        } finally {

            setGuardando(false);

        }
    }

    function cancelar() {
        onCancelar();
    }

    return (
        <Paper
            component="section"
            elevation={0}
            sx={{
                p: { xs: 2.5, sm: 3.5 },
                mb: 3,
                border: 1,
                borderColor: "divider",
                borderRadius: 4,
                bgcolor: "background.paper"
            }}
        >
            <Typography
                component="h2"
                variant="h5"
                sx={{ mb: 2.5, fontWeight: 700 }}
            >
                {cursoEditar ? "Editar curso" : "Nuevo Curso"}
            </Typography>

            <Box
                component="form"
                onSubmit={guardar}
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))"
                    },
                    gap: 2
                }}
            >
                <TextField
                    id="codigo"
                    name="codigo"
                    label="Código"
                    type="text"
                    value={formulario.codigo}
                    onChange={manejarCambio}
                    required
                    fullWidth
                />

                <TextField
                    id="nombre"
                    name="nombre"
                    label="Nombre"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    required
                    fullWidth
                />

                <TextField
                    id="docente"
                    name="docente"
                    label="Docente"
                    value={formulario.docente}
                    onChange={manejarCambio}
                    required
                    fullWidth
                />

                <TextField
                    id="duracion"
                    name="duracion"
                    label="Duración (horas)"
                    type="number"
                    value={formulario.duracion}
                    onChange={manejarCambio}
                    required
                    fullWidth
                />

                <Box
                    sx={{
                        gridColumn: "1 / -1",
                        display: "flex",
                        justifyContent: "flex-end",
                        flexWrap: "wrap",
                        gap: 1.5,
                        mt: 1
                    }}
                >
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={guardando}
                    >
                        {guardando
                            ? "Guardando..."
                            : cursoEditar
                                ? "Guardar cambios"
                                : "Guardar"}
                    </Button>

                    {cursoEditar && (
                        <Button
                            type="button"
                            onClick={cancelar}
                            disabled={guardando}
                            variant="outlined"
                        >
                            Cancelar
                        </Button>
                    )}
                </Box>

                {error && (
                    <Alert
                        severity="error"
                        role="alert"
                        sx={{ gridColumn: "1 / -1" }}
                    >
                        {error}
                    </Alert>
                )}
            </Box>
        </Paper>
    );
}

export default FormularioCurso;