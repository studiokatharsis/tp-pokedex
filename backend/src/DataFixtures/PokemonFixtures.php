<?php

namespace App\DataFixtures;

use App\Entity\Pokemon;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class PokemonFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $data = [
            ['Bulbizarre', 25, 5, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/001.png', ['Plante', 'Poison']],
            ['Salamèche', 28, 6, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/004.png', ['Feu']],
            ['Carapuce', 21, 4, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/007.png', ['Eau']],
            ['Aspicot', 16, 2, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/013.png', ['Insecte', 'Poison']],
            ['Roucool', 30, 7, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/016.png', ['Normal', 'Vol']],
            ['Rattata', 18, 6, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/019.png', ['Normal']],
            ['Piafabec', 14, 5, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/021.png', ['Normal', 'Vol']],
            ['Abo', 16, 4, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/023.png', ['Poison']],
            ['Pikachu', 21, 7, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/025.png', ['Electrik']],
            ['Sabelette', 19, 3, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/027.png', ['Normal']],
            ['Mélofée', 25, 5, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/035.png', ['Fée']],
            ['Groupix', 17, 8, 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/037.png', ['Feu']],
        ];

        foreach ($data as [$name, $hp, $cp, $picture, $types]) {
            $pokemon = (new Pokemon())
                ->setName($name)
                ->setHp($hp)
                ->setCp($cp)
                ->setPicture($picture)
                ->setTypes($types);
            $manager->persist($pokemon);
        }

        $manager->flush();
    }
}
