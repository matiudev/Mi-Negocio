import { View, Text, TouchableOpacity, Modal } from 'react-native'
import { useState } from 'react'
import { Pencil, ShoppingBag } from 'lucide-react-native'
import { useTheme } from '@/theme/useTheme'
import { ModalAgregarProducto } from '@/feature/productos'

const ListarProductos = ({ producto }) => {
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
          <ShoppingBag size={18} color={colors.primary} />
        </View>

        <View className="flex-1 gap-0.5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-medium text-base" style={{ color: colors.text }}>
                {producto.nombre}
              </Text>
              <Text className="font-semibold text-sm" style={{ color: colors.primary }}>
                ${producto.precio.toLocaleString()}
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
        <ModalAgregarProducto
          onClose={() => setModalVisible(false)}
          productoInicial={producto}
        />
      </Modal>
    </>
  )
}

export default ListarProductos;
