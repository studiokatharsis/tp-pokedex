<?php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
class Pokemon
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 50)]
    private string $name = '';

    #[ORM\Column]
    private int $hp = 0;

    #[ORM\Column]
    private int $cp = 0;

    #[ORM\Column(length: 255)]
    private string $picture = '';

    /** @var list<string> */
    #[ORM\Column(type: Types::JSON)]
    private array $types = [];

    #[ORM\Column]
    private \DateTimeImmutable $created;

    public function __construct()
    {
        $this->created = new \DateTimeImmutable();
    }

    public function getId(): ?int { return $this->id; }

    public function getName(): string { return $this->name; }
    public function setName(string $name): static { $this->name = $name; return $this; }

    public function getHp(): int { return $this->hp; }
    public function setHp(int $hp): static { $this->hp = $hp; return $this; }

    public function getCp(): int { return $this->cp; }
    public function setCp(int $cp): static { $this->cp = $cp; return $this; }

    public function getPicture(): string { return $this->picture; }
    public function setPicture(string $picture): static { $this->picture = $picture; return $this; }

    /** @return list<string> */
    public function getTypes(): array { return $this->types; }
    /** @param list<string> $types */
    public function setTypes(array $types): static { $this->types = array_values($types); return $this; }

    public function getCreated(): \DateTimeImmutable { return $this->created; }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'hp' => $this->hp,
            'cp' => $this->cp,
            'picture' => $this->picture,
            'types' => $this->types,
            'created' => $this->created->format(\DATE_ATOM),
        ];
    }
}
