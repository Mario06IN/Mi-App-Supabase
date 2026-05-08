import { createClient } from '@supabase/supabase-js'
import readline from 'readline'

const supabaseUrl = 'https://rrzknguikjimymbahnzx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJyemtuZ3Vpa2ppbXltYmFobnp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5NDMwMzYsImV4cCI6MjA5MzUxOTAzNn0.oPhUIjNu1Lwn0Ih59IdxUTCXyjIeDqS6vl6hWUP8SaE'

const supabase = createClient(supabaseUrl, supabaseKey)

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function preguntar(pregunta) {
  return new Promise((resolve) => {
    rl.question(pregunta, (respuesta) => {
      if (respuesta.trim() === '') {
        console.log('No puedes dejar este campo vacío')
        resolve(preguntar(pregunta)) // vuelve a preguntar
      } else {
        resolve(respuesta)
      }
    })
  })
}

async function capturarDatos() {
  console.log('\nREGISTRO DE ESTUDIANTE\n')

  const nombre = await preguntar('Ingresa el nombre: ')
  const carrera = await preguntar('Ingresa la carrera: ')

  return { nombre, carrera }
}

async function insertarEstudiante(estudiante) {
  const { data, error } = await supabase
    .from('estudiantes')
    .insert([estudiante])

  if (error) {
    console.log('Error al insertar:', error)
  } else {
    console.log('Registro guardado correctamente')
  }
}

async function mostrarEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('\nLISTA DE ESTUDIANTES')
    console.table(data)
  }
}

async function main() {
  const datos = await capturarDatos()
  await insertarEstudiante(datos)
  await mostrarEstudiantes()
  rl.close()
}

main()