from django.shortcuts import render
from rest_framework import generics,status
from .serializers import Userserializer,LoginSerializer,ProfileSerializer,LogoutSerializer
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken


class RegisterView(generics.CreateAPIView):
    serializer_class = Userserializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data =request.data)
        serializer.is_valid(raise_exception = True)
        user = serializer.save()
        return Response({
            'user': Userserializer(user, context = self.get_serializer_context()).data,
            'message':'user created successfully'
        },status = status.HTTP_201_CREATED)
        

class LoginView(generics.CreateAPIView):
    serializer_class = LoginSerializer
    
    def create(self,request,*args,**kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data['user']

        refreshtoken = RefreshToken.for_user(user)

        return Response({
            'user': Userserializer(user, context=self.get_serializer_context()).data,
            'refresh': str(refreshtoken),
            'access': str(refreshtoken.access_token)
        }, status=status.HTTP_200_OK)

class ProfileView(generics.RetrieveAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_object(self) -> object:
        return self.request.user

class LogoutView(generics.CreateAPIView):
    serializer_class = LogoutSerializer
    permission_classes = [IsAuthenticated]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data = request.data)
        serializer.is_valid(raise_exception = True)
        serializer.save()
        return Response({'message':'user logged out successfully'},status = status.HTTP_200_OK)


from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from ai_chatbot import get_ai_response


class ChatbotView(APIView):

    def post(self, request):
        user_message = request.data.get("message")

        if not user_message:
            return Response(
                {"error": "Message is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        ai_reply = get_ai_response(user_message)

        return Response({
            "user": user_message,
            "bot": ai_reply
        })