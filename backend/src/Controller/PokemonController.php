<?php

namespace App\Controller;

use App\Entity\Pokemon;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/pokemons')]
class PokemonController extends AbstractController
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
    }

    #[Route('', name: 'api_pokemon_list', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $pokemons = $this->em->getRepository(Pokemon::class)->findBy([], ['id' => 'ASC']);

        return $this->json(array_map(static fn (Pokemon $p) => $p->toArray(), $pokemons));
    }

    #[Route('/{id}', name: 'api_pokemon_show', requirements: ['id' => '\d+'], methods: ['GET'])]
    public function show(int $id): JsonResponse
    {
        $pokemon = $this->em->find(Pokemon::class, $id);

        return $pokemon
            ? $this->json($pokemon->toArray())
            : $this->json(['message' => 'Pokémon introuvable'], Response::HTTP_NOT_FOUND);
    }

    #[Route('', name: 'api_pokemon_create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $pokemon = new Pokemon();
        if ($error = $this->hydrate($pokemon, $request)) {
            return $this->json(['message' => $error], Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($pokemon);
        $this->em->flush();

        return $this->json($pokemon->toArray(), Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'api_pokemon_update', requirements: ['id' => '\d+'], methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $pokemon = $this->em->find(Pokemon::class, $id);
        if (!$pokemon) {
            return $this->json(['message' => 'Pokémon introuvable'], Response::HTTP_NOT_FOUND);
        }
        if ($error = $this->hydrate($pokemon, $request)) {
            return $this->json(['message' => $error], Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($pokemon->toArray());
    }

    #[Route('/{id}', name: 'api_pokemon_delete', requirements: ['id' => '\d+'], methods: ['DELETE'])]
    public function delete(int $id): JsonResponse
    {
        $pokemon = $this->em->find(Pokemon::class, $id);
        if (!$pokemon) {
            return $this->json(['message' => 'Pokémon introuvable'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($pokemon);
        $this->em->flush();

        return new JsonResponse(null, Response::HTTP_NO_CONTENT);
    }

    private function hydrate(Pokemon $pokemon, Request $request): ?string
    {
        $data = json_decode($request->getContent(), true);
        if (!is_array($data)) {
            return 'Corps de requête JSON invalide';
        }

        $name = trim((string) ($data['name'] ?? ''));
        if (mb_strlen($name) < 3 || mb_strlen($name) > 25) {
            return 'name : entre 3 et 25 caractères';
        }
        if (!isset($data['hp']) || !is_int($data['hp']) || $data['hp'] < 1 || $data['hp'] > 999) {
            return 'hp : entier entre 1 et 999';
        }
        if (!isset($data['cp']) || !is_int($data['cp']) || $data['cp'] < 0 || $data['cp'] > 99) {
            return 'cp : entier entre 0 et 99';
        }
        $picture = trim((string) ($data['picture'] ?? ''));
        if (!preg_match('#^https?://#i', $picture)) {
            return 'picture : URL http(s) attendue';
        }
        $types = $data['types'] ?? null;
        if (!is_array($types) || count($types) < 1 || count($types) > 3 || array_filter($types, 'is_string') !== $types) {
            return 'types : tableau de 1 à 3 chaînes';
        }

        $pokemon->setName($name)->setHp($data['hp'])->setCp($data['cp'])->setPicture($picture)->setTypes($types);

        return null;
    }
}
