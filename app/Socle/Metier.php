<?php

namespace App\Socle;

enum Metier: string
{
    case SuperAdmin = 'super-admin';
    case Directeur = 'directeur';
    case Secretariat = 'secretariat';
    case Comptabilite = 'comptabilite';
    case Professeur = 'professeur';
    case Etudiant = 'etudiant';
    case Parent = 'parent';

    public function libelle(): string
    {
        return match ($this) {
            self::SuperAdmin => 'Super-admin',
            self::Directeur => 'Directeur',
            self::Secretariat => 'Secrétariat',
            self::Comptabilite => 'Comptabilité',
            self::Professeur => 'Professeur',
            self::Etudiant => 'Étudiant',
            self::Parent => 'Parent',
        };
    }
}
