const Url_BASE = 'https://rickandmortyapi.com/api'


export async function getCharacteres() {
  //https://rickandmortyapi.com/api
  const url = Url_BASE + '/character'
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Deu ruim')
  }
  const data = await response.json()
  return data.results
}