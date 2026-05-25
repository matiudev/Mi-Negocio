import { View, Text, TouchableOpacity, Modal } from 'react-native'
import { useState } from 'react'
import { Pencil, User } from 'lucide-react-native'
import { useTheme } from "@/theme/useTheme"
import { ModalAgregarCliente } from '@/feature/clientes'

const ListarClientes = ({ cliente }) => {
  const { colors } = useTheme()
  const [modalVisible, setModalVisible] = useState(false)

  return (
    <>
      <View
        className="flex-row items-center gap-3 py-3"
        style={{ borderBottomWidth: 0.5, borderBottomColor: colors.border }}
      >
        <View
          className="w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.primaryLight }}
        >
          <User size={18} color={colors.primary} />
        </View>

        <View className="flex-1 gap-0.5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-medium text-base" style={{ color: colors.text }}>
                {cliente.nombre}
              </Text>
            </View>
            <TouchableOpacity onPress={() => setModalVisible(true)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Pencil size={16} color={colors.icon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <ModalAgregarCliente
          onClose={() => setModalVisible(false)}
          clienteInicial={cliente}
        />
      </Modal>
    </>
  )
}

export default ListarClientes;
