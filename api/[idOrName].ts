export default defineEventHandler(async (event) => {

  const config = useRuntimeConfig()
  const params = getRouterParams(event)
  const idOrName = params.idOrName

  try {

    const data = await $fetch(`${config.public.apiBase}/${idOrName}`)

    return {
      name: data.name,
      id: data.id,
      height: data.height,
      weight: data.weight,

      //  The 4 sprites 
      sprites: {
        front_default: data.sprites.front_default,
        back_default: data.sprites.back_default,
        front_shiny: data.sprites.front_shiny,
        back_shiny: data.sprites.back_shiny
      },

      // Cry
      cry: data.cries?.latest || null,

      // Abilities
      abilities: data.abilities?.map((a: any) => a.ability.name) || []
    }

  } catch {

    throw createError({
      statusCode: 404,
      statusMessage: "Pokemon NOT FOUND!"
    })

  }

})