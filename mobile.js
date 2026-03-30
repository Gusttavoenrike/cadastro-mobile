import React, { useState } from 'react';
import {
    Text, View, StyleSheet, TextInput, TouchableOpacity, Alert
} from 'react-native';

export default function App() {
    // Estado para controlar qual tela exibir: 'login', 'cadastro' ou 'home'
    const [telaAtual, setTelaAtual] = useState('login');

    // Simulação de Banco de Dados (Lista de usuários)
    const [usuarios, setUsuarios] = useState([]);

    // Estados dos inputs
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    // Função para Cadastrar
    const handleCadastro = () => {
        if (email === '' || senha === '') {
            Alert.alert('Erro', 'Preencha todos os campos!');
            return;
        }

        const novoUsuario = { email, senha };
        setUsuarios([...usuarios, novoUsuario]);
        Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');

        // Limpa campos e volta para o login
        setEmail('');
        setSenha('');
        setTelaAtual('login');
    };

    // Função para Logar
    const handleLogin = () => {
        const usuarioEncontrado = usuarios.find(
            (user) => user.email === email && user.senha === senha
        );

        if (usuarioEncontrado) {
            setTelaAtual('home');
        } else {
            Alert.alert('Erro', 'E-mail ou senha incorretos.');
        }
    };

    // --- TELAS ---

    if (telaAtual === 'login') {
        return (
            <View style={styles.container}>
                <Text style={styles.titulo}>Login</Text>
                <TextInput
                    style={styles.input}
                    placeholder="E-mail"
                    onChangeText={setEmail}
                    value={email}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    secureTextEntry
                    onChangeText={setSenha}
                    value={senha}
                />
                <TouchableOpacity style={styles.botao} onPress={handleLogin}>
                    <Text style={styles.botaoTexto}>Entrar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => { setTelaAtual('cadastro'); setEmail(''); setSenha(''); }}>
                    <Text style={styles.link}>Não tem cadastro? Clique aqui</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (telaAtual === 'cadastro') {
        return (
            <View style={styles.container}>
                <Text style={styles.titulo}>Criar Conta</Text>
                <TextInput
                    style={styles.input}
                    placeholder="E-mail para login"
                    onChangeText={setEmail}
                    value={email}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Crie uma senha"
                    secureTextEntry
                    onChangeText={setSenha}
                    value={senha}
                />
                <TouchableOpacity style={[styles.botao, { backgroundColor: '#28a745' }]} onPress={handleCadastro}>
                    <Text style={styles.botaoTexto}>Salvar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setTelaAtual('login')}>
                    <Text style={styles.link}>Voltar para Login</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (telaAtual === 'home') {
        return (
            <View style={styles.container}>
                <Image
                    source={require("./assets/git.jpg" >} //
                    caminho da imagem
                    style=(styles.logo)
                <Text style={styles.sucessoTexto}>Você está com acesso liberado!</Text>
                <TouchableOpacity style={[styles.botao, { marginTop: 20 }]} onPress={() => setTelaAtual('login')}>
                    <Text style={styles.botaoTexto}>Sair</Text>
                </TouchableOpacity>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    botao: {
        width: '100%',
        height: 50,
        backgroundColor: '#007bff',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botaoTexto: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    link: {
        marginTop: 20,
        color: '#007bff',
        textDecorationLine: 'underline',
    },
    sucessoTexto: {
        fontSize: 20,
        fontWeight: '500',
        textAlign: 'center',
    }
});
