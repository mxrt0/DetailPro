import type { GalleryCategory, GalleryItem } from '../types'

export const galleryCategories: Record<GalleryCategory, string> = {
  correction: 'Корекция на лака',
  exterior: 'Екстериор',
  interior: 'Интериор',
  ceramic: 'Керамична защита',
}

export const galleryItems: GalleryItem[] = [
  {
    category: 'exterior',
    caption: 'Матово черно купе след цялостен детайлинг',
    featured: true,
    image: {
      id: '1787178605268-36282fb87172',
      alt: 'Матово черен спортен автомобил в светло минималистично студио',
    },
  },
  {
    category: 'correction',
    caption: 'Корекция на лака с орбитална машина',
    image: {
      id: '1708805282695-ef186db20192',
      alt: 'Детайлер полира каросерията с орбитална полираща машина',
    },
  },
  {
    category: 'ceramic',
    caption: 'Финално изтриване след нанасяне на покритие',
    image: {
      id: '1761934657948-708146148588',
      alt: 'Сива микрофибърна кърпа върху черен лак',
    },
  },
  {
    category: 'interior',
    caption: 'Почистена и подхранена кожа',
    image: {
      id: '1649136378672-b965cb9935d5',
      alt: 'Интериор с кафяви кожени седалки и волан',
    },
  },
  {
    category: 'exterior',
    caption: 'Измиване с активна пяна и вода под налягане',
    image: {
      id: '1520340356584-f9917d1eea6f',
      alt: 'Черно-бяла снимка на черен автомобил по време на измиване',
    },
  },
  {
    category: 'ceramic',
    caption: 'Дълбок блясък след керамична защита',
    featured: true,
    image: {
      id: '1772309500420-0afbabfbea85',
      alt: 'Отблизо: син лак с ясни отражения след нанасяне на защита',
    },
  },
  {
    category: 'correction',
    caption: 'Полиране с мека финишна подложка',
    image: {
      id: '1632823469901-5d2cfff5ba50',
      alt: 'Полираща машина с жълта подложка върху каросерия',
    },
  },
  {
    category: 'interior',
    caption: 'Детайлно почистване на таблото',
    image: {
      id: '1771491237209-b89bc7290588',
      alt: 'Детайлер почиства таблото на автомобил с мека четка',
    },
  },
  {
    category: 'exterior',
    caption: 'Почистване на джантите и спирачните апарати',
    wide: true,
    image: {
      id: '1565689876697-e467b6c54da2',
      alt: 'Измиване на червена джанта с пяна',
    },
  },
  {
    category: 'correction',
    caption: 'Полиран лак без холограми',
    wide: true,
    image: {
      id: '1711513503808-53380d724182',
      alt: 'Червен спортен автомобил в осветено студио след полиране',
    },
  },
  {
    category: 'interior',
    caption: 'Салон, готов за предаване',
    image: {
      id: '1599912027667-755b68b4dd3b',
      alt: 'Интериор на автомобил с черно и кафяво табло',
    },
  },
  {
    category: 'ceramic',
    caption: 'Отражения в защитен черен лак',
    image: {
      id: '1526459915562-c5ca724b1d02',
      alt: 'Отблизо: черен автомобил с отражения по каросерията',
    },
  },
]
