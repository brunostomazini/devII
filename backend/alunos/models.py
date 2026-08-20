from django.db import models
from django.core.exceptions import ValidationError
from datetime import date

class Aluno(models.Model):
    nome = models.CharField(max_length=100)
    email = models.EmailField(max_length=100, unique=True, error_messages={
        "unique": "Este e-mail já está cadastrado para outro aluno."
    })
    data_nascimento = models.DateField()
    matricula = models.CharField(max_length=20, unique=True, error_messages={
        "unique": "Esta matrícula já está cadastrada para outro aluno."
    })

    def __str__(self):
        return self.nome

    def clean(self):

        errors = {}

        if self.data_nascimento and self.data_nascimento > date.today():
            errors['data_nascimento'] = (
                'A data de nascimento não pode ser no futuro.'
            )
            
        if self.matricula:
            matricula_existente = Aluno.objects.filter(
                matricula=self.matricula
            ).exclude(pk=self.pk).exists()

            if matricula_existente:
                errors['matricula'] = (
                    'Esta matrícula já está cadastrada para outro aluno.'
                )

        if self.email:
            email_existente = Aluno.objects.filter(
                email=self.email
            ).exclude(pk=self.pk).exists()

            if email_existente:
                errors['email'] = (
                    'Este e-mail já está cadastrado para outro aluno.'
                )

        if errors:
            raise ValidationError(errors)

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)