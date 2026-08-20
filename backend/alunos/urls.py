from django.urls import path
from .views import AlunoListView, AlunoCreateView, AlunoDetailView, AlunoUpdateView, AlunoDeleteView

urlpatterns = [
    path('list/', AlunoListView.as_view(), name='aluno-list'),
    path('create/', AlunoCreateView.as_view(), name='aluno-create'),
    path('detail/<int:pk>/', AlunoDetailView.as_view(), name='aluno-detail'),
    path('update/<int:pk>/', AlunoUpdateView.as_view(), name='aluno-update'),
    path('delete/<int:pk>/', AlunoDeleteView.as_view(), name='aluno-delete'),
]
