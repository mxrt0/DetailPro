import type { ImageAsset } from '../types'

export const heroImages = {
  wide: {
    id: '1485291571150-772bcfc10da5',
    alt: 'Черен седан в тъмно студио, светлината очертава линията на каросерията',
  },
  tall: {
    id: '1567808291548-fc3ee04dbcf0',
    alt: 'Черен спортен автомобил под студийно осветление в подземен гараж',
  },
} satisfies Record<string, ImageAsset>

export const aboutImage: ImageAsset = {
  id: '1632823469850-2f77dd9c7f93',
  alt: 'Детайлер нанася защитен восък върху капака на автомобил',
}

export const beforeAfterImage: ImageAsset = {
  id: '1773236321529-fe13541e95f2',
  alt: 'Отблизо: полиран лак с дълбок цвят и чисти отражения',
}
