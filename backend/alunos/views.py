from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.exceptions import ValidationError
from .models import Aluno
from .serializers import AlunoSerializer


class AlunoListView(APIView):
    def get(self, request):
        alunos = Aluno.objects.all()
        serializer = AlunoSerializer(alunos, many=True)

        return Response(serializer.data)


class AlunoCreateView(APIView):
    def post(self, request):
        serializer = AlunoSerializer(data=request.data)

        if serializer.is_valid():
            try:
                serializer.save()
                return Response(
                    serializer.data,
                    status=status.HTTP_201_CREATED
                )
            except ValidationError as error:
                return Response(
                    error.message_dict,
                    status=status.HTTP_400_BAD_REQUEST
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class AlunoDetailView(APIView):
    def get(self, request, pk):
        try:
            aluno = Aluno.objects.get(pk=pk)
        except Aluno.DoesNotExist:
            return Response(
                {"detail": "Aluno não encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AlunoSerializer(aluno)

        return Response(serializer.data)


class AlunoUpdateView(APIView):
    def put(self, request, pk):
        try:
            aluno = Aluno.objects.get(pk=pk)
        except Aluno.DoesNotExist:
            return Response(
                {"detail": "Aluno não encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AlunoSerializer(
            aluno,
            data=request.data
        )

        if serializer.is_valid():
            try:
                serializer.save()
                return Response(serializer.data)
            except ValidationError as error:
                return Response(
                    error.message_dict,
                    status=status.HTTP_400_BAD_REQUEST
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class AlunoDeleteView(APIView):
    def delete(self, request, pk):
        try:
            aluno = Aluno.objects.get(pk=pk)
        except Aluno.DoesNotExist:
            return Response(
                {"detail": "Aluno não encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        aluno.delete()

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )