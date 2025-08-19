import { IngredientData } from '../types';

export const ingredientsData: IngredientData = {
  broths: {
    traditional: [
      {
        id: 'tonkotsu',
        name: 'Tonkotsu',
        category: 'broth',
        description: 'Rich, creamy pork bone broth - the Hakata classic',
        color: '#F5E6D3',
        isTraditional: true,
        points: 10
      },
      {
        id: 'shoyu',
        name: 'Shoyu',
        category: 'broth',
        description: 'Clear soy sauce base - Tokyo\'s signature style',
        color: '#8B4513',
        isTraditional: true,
        points: 10
      },
      {
        id: 'miso',
        name: 'Miso',
        category: 'broth',
        description: 'Hearty fermented soybean paste - Sapporo\'s pride',
        color: '#D2691E',
        isTraditional: true,
        points: 10
      },
      {
        id: 'shio',
        name: 'Shio',
        category: 'broth',
        description: 'Light salt-based broth - delicate and clean',
        color: '#F0E5D8',
        isTraditional: true,
        points: 10
      }
    ],
    creative: [
      {
        id: 'matcha',
        name: 'Matcha',
        category: 'broth',
        description: 'Experimental green tea base - for the adventurous',
        color: '#7CB342',
        isTraditional: false,
        requiredLevel: 3,
        points: 15
      },
      {
        id: 'coffee',
        name: 'Coffee',
        category: 'broth',
        description: 'Bold coffee-infused broth - wake up your taste buds',
        color: '#3E2723',
        isTraditional: false,
        requiredLevel: 4,
        points: 15
      },
      {
        id: 'dessert',
        name: 'Dessert',
        category: 'broth',
        description: 'Sweet dessert-style base - break all the rules',
        color: '#FFB6C1',
        isTraditional: false,
        requiredLevel: 5,
        points: 20
      },
      {
        id: 'curry',
        name: 'Curry',
        category: 'broth',
        description: 'Spiced fusion madness - Japanese curry meets ramen',
        color: '#FFB347',
        isTraditional: false,
        requiredLevel: 2,
        points: 12
      },
      {
        id: 'tomato',
        name: 'Tomato',
        category: 'broth',
        description: 'Italian-Japanese fusion - like marinara\'s cool cousin',
        color: '#FF6B6B',
        isTraditional: false,
        requiredLevel: 2,
        points: 12
      },
      {
        id: 'coconut',
        name: 'Coconut',
        category: 'broth',
        description: 'Tropical twist - creamy Thai vibes in ramen form',
        color: '#FFF8DC',
        isTraditional: false,
        requiredLevel: 3,
        points: 15
      },
      {
        id: 'chocolate',
        name: 'Chocolate',
        category: 'broth',
        description: 'Dessert ramen - because why not?',
        color: '#7B3F00',
        isTraditional: false,
        requiredLevel: 6,
        points: 25
      },
      {
        id: 'cheese',
        name: 'Cheese',
        category: 'broth',
        description: 'Mac and cheese\'s sophisticated sibling',
        color: '#FFD700',
        isTraditional: false,
        requiredLevel: 4,
        points: 18
      }
    ]
  },
  noodles: {
    traditional: [
      {
        id: 'thin_straight',
        name: 'Thin Straight',
        category: 'noodles',
        description: 'Tokyo-style classics - quick cooking, delicate texture',
        isTraditional: true,
        points: 8
      },
      {
        id: 'medium_wavy',
        name: 'Medium Wavy',
        category: 'noodles',
        description: 'All-purpose champions - holds broth like a boss',
        isTraditional: true,
        points: 8
      },
      {
        id: 'thick_chewy',
        name: 'Thick Chewy',
        category: 'noodles',
        description: 'Kitakata legends - substantial bite, maximum satisfaction',
        isTraditional: true,
        points: 8
      },
      {
        id: 'extra_thin',
        name: 'Extra Thin',
        category: 'noodles',
        description: 'Hakata favorites - perfect for firm \'barikata\' lovers',
        isTraditional: true,
        points: 8
      }
    ],
    creative: [
      {
        id: 'udon_thick',
        name: 'Udon Thick',
        category: 'noodles',
        description: 'Breaking boundaries with fat, bouncy noodles',
        isTraditional: false,
        requiredLevel: 3,
        points: 12
      },
      {
        id: 'glass_noodles',
        name: 'Glass Noodles',
        category: 'noodles',
        description: 'Transparent rebellion - light and slippery',
        isTraditional: false,
        requiredLevel: 4,
        points: 12
      },
      {
        id: 'zucchini_spirals',
        name: 'Zucchini Spirals',
        category: 'noodles',
        description: 'Veggie power - when you\'re feeling healthy',
        isTraditional: false,
        requiredLevel: 2,
        points: 10
      },
      {
        id: 'rainbow',
        name: 'Rainbow Noodles',
        category: 'noodles',
        description: 'Unicorn-approved multicolor mayhem',
        isTraditional: false,
        requiredLevel: 5,
        points: 20
      }
    ]
  },
  toppings: {
    traditional: [
      {
        id: 'chashu',
        name: 'Chashu',
        category: 'toppings',
        description: 'Melt-in-your-mouth pork belly - blow-torched to perfection',
        isTraditional: true,
        points: 5
      },
      {
        id: 'ajitama',
        name: 'Ajitama',
        category: 'toppings',
        description: 'The golden egg - soft-boiled and marinated in umami heaven',
        isTraditional: true,
        points: 5
      },
      {
        id: 'nori',
        name: 'Nori',
        category: 'toppings',
        description: 'Crispy seaweed sheets - adds ocean essence',
        isTraditional: true,
        points: 3
      },
      {
        id: 'menma',
        name: 'Menma',
        category: 'toppings',
        description: 'Fermented bamboo - crunchy, tangy, essential',
        isTraditional: true,
        points: 3
      },
      {
        id: 'negi',
        name: 'Green Onions',
        category: 'toppings',
        description: 'Fresh green onions - the finishing touch',
        isTraditional: true,
        points: 2
      },
      {
        id: 'corn',
        name: 'Corn',
        category: 'toppings',
        description: 'Hokkaido\'s sweet addition',
        isTraditional: true,
        points: 3
      },
      {
        id: 'butter',
        name: 'Butter',
        category: 'toppings',
        description: 'Sapporo-style richness',
        isTraditional: true,
        points: 3
      }
    ],
    creative: [
      {
        id: 'avocado',
        name: 'Avocado',
        category: 'toppings',
        description: 'Millennial approved - creamy green goodness',
        isTraditional: false,
        requiredLevel: 2,
        points: 5
      },
      {
        id: 'kimchi',
        name: 'Kimchi',
        category: 'toppings',
        description: 'Korean kick - fermented fire',
        isTraditional: false,
        requiredLevel: 2,
        points: 5
      },
      {
        id: 'bacon',
        name: 'Bacon',
        category: 'toppings',
        description: 'Because everything\'s better with bacon',
        isTraditional: false,
        requiredLevel: 3,
        points: 6
      },
      {
        id: 'poached_egg',
        name: 'Poached Egg',
        category: 'toppings',
        description: 'Runny yolk luxury',
        isTraditional: false,
        requiredLevel: 2,
        points: 5
      },
      {
        id: 'fried_chicken',
        name: 'Fried Chicken',
        category: 'toppings',
        description: 'Nashville hot meets Tokyo cool',
        isTraditional: false,
        requiredLevel: 4,
        points: 8
      },
      {
        id: 'ice_cream',
        name: 'Ice Cream',
        category: 'toppings',
        description: 'Sweet rebellion - vanilla, matcha, or go wild',
        isTraditional: false,
        requiredLevel: 5,
        points: 15
      },
      {
        id: 'marshmallows',
        name: 'Marshmallows',
        category: 'toppings',
        description: 'Fluffy clouds of confusion',
        isTraditional: false,
        requiredLevel: 6,
        points: 10
      },
      {
        id: 'gummy_bears',
        name: 'Gummy Bears',
        category: 'toppings',
        description: 'Chewy chaos agents',
        isTraditional: false,
        requiredLevel: 7,
        points: 12
      },
      {
        id: 'sriracha',
        name: 'Sriracha',
        category: 'toppings',
        description: 'Rooster sauce revolution',
        isTraditional: false,
        points: 3
      },
      {
        id: 'truffle_oil',
        name: 'Truffle Oil',
        category: 'toppings',
        description: 'Fancy fungi fragrance',
        isTraditional: false,
        requiredLevel: 8,
        points: 20
      }
    ]
  }
};