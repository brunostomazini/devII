from rest_framework import serializers
from datetime import date
from .models import Aluno


class AlunoSerializer(serializers.ModelSerializer):
    idade = serializers.SerializerMethodField()

    class Meta:
        model = Aluno
        fields = ['id', 'nome', 'email', 'data_nascimento', 'matricula', 'idade']

    def get_idade(self, obj):
        hoje = date.today()

        idade = hoje.year - obj.data_nascimento.year

        if (hoje.month, hoje.day) < (obj.data_nascimento.month, obj.data_nascimento.day):
            idade -= 1

        return idade