import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Image, ScrollView, Modal, TextInput, KeyboardAvoidingView } from 'react-native';
import { colors, shadows } from '../theme/colors';
import { Feather } from '@expo/vector-icons';

// Mock Data
const categories = ['Comidas', 'Bebidas', 'Postres', 'Extras'];
const menuItems = [
  { id: '1', name: 'Hamburguesa Premium', price: 14.99, category: 'Comidas', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80' },
  { id: '2', name: 'Tacos Al Pastor (x3)', price: 12.50, category: 'Comidas', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=300&q=80' },
  { id: '3', name: 'Pizza Margarita', price: 16.00, category: 'Comidas', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=300&q=80' },
  { id: '4', name: 'Cóctel Mojito', price: 8.00, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=300&q=80' },
  { id: '5', name: 'Cerveza Artesanal', price: 6.50, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=300&q=80' },
];

export default function OrderingScreen() {
  const [activeCategory, setActiveCategory] = useState('Comidas');
  const [order, setOrder] = useState([]);
  const [noteModalVisible, setNoteModalVisible] = useState(false);
  const [currentNoteItem, setCurrentNoteItem] = useState(null);
  const [noteText, setNoteText] = useState('');

  const filteredMenu = menuItems.filter(item => item.category === activeCategory);

  const addToOrder = (item) => {
    setOrder([...order, { ...item, orderId: Date.now().toString(), notes: '' }]);
  };

  const removeOrder = (orderId) => {
    setOrder(order.filter(o => o.orderId !== orderId));
  };

  const openNoteModal = (item) => {
    setCurrentNoteItem(item);
    setNoteText(item.notes || '');
    setNoteModalVisible(true);
  };

  const saveNote = () => {
    setOrder(order.map(o => o.orderId === currentNoteItem.orderId ? { ...o, notes: noteText } : o));
    setNoteModalVisible(false);
  };

  const renderMenuItem = ({ item }) => (
    <TouchableOpacity style={styles.menuCard} onPress={() => addToOrder(item)} activeOpacity={0.7}>
      <Image source={{ uri: item.image }} style={styles.menuImage} />
      <View style={styles.menuCardContent}>
        <Text style={styles.menuItemName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.menuItemFooter}>
          <Text style={styles.menuItemPrice}>${item.price.toFixed(2)}</Text>
          <View style={styles.addButton}>
            <Feather name="plus" size={16} color="#FFF" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header / Tabs */}
      <View style={styles.header}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContainer}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.tab, activeCategory === cat && styles.activeTab]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.tabText, activeCategory === cat && styles.activeTabText]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menú Grid */}
      <View style={styles.menuContainer}>
        <FlatList
          data={filteredMenu}
          renderItem={renderMenuItem}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.menuList}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Resumen de Orden (Bottom Panel) */}
      <View style={styles.orderPanel}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderTitle}>Orden Actual ({order.length})</Text>
          <Text style={styles.orderTotal}>
            ${order.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
          </Text>
        </View>
        
        <FlatList
          data={order}
          keyExtractor={item => item.orderId}
          renderItem={({ item }) => (
            <View style={styles.orderItem}>
              <View style={styles.orderItemInfo}>
                <Text style={styles.orderItemName}>{item.name}</Text>
                <Text style={styles.orderItemPrice}>${item.price.toFixed(2)}</Text>
                {item.notes ? (
                  <Text style={styles.orderItemNote}>📝 {item.notes}</Text>
                ) : null}
              </View>
              <View style={styles.orderItemActions}>
                <TouchableOpacity style={styles.noteButton} onPress={() => openNoteModal(item)}>
                  <Feather name="edit-3" size={16} color={colors.accent} />
                  <Text style={styles.noteButtonText}>Nota</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteButton} onPress={() => removeOrder(item.orderId)}>
                  <Feather name="trash-2" size={18} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </View>
          )}
          contentContainerStyle={styles.orderList}
        />
      </View>

      {/* Modal de Notas */}
      <Modal visible={noteModalVisible} transparent animationType="slide">
        <KeyboardAvoidingView behavior="padding" style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Agregar Nota</Text>
            <Text style={styles.modalSubtitle}>{currentNoteItem?.name}</Text>
            
            <TextInput
              style={styles.noteInput}
              placeholder="Ej: sin cebolla, salsa aparte..."
              placeholderTextColor={colors.textMuted}
              multiline
              value={noteText}
              onChangeText={setNoteText}
              autoFocus
            />
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalButtonCancel} onPress={() => setNoteModalVisible(false)}>
                <Text style={styles.modalButtonTextCancel}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButtonSave} onPress={saveNote}>
                <Text style={styles.modalButtonTextSave}>Guardar Nota</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { height: 60, borderBottomWidth: 1, borderBottomColor: colors.border },
  tabsContainer: { paddingHorizontal: 16, alignItems: 'center' },
  tab: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginRight: 12, backgroundColor: colors.surface },
  activeTab: { backgroundColor: colors.accent, ...shadows.neon },
  tabText: { color: colors.textSecondary, fontWeight: '600' },
  activeTabText: { color: '#FFF' },
  
  menuContainer: { flex: 3 },
  menuList: { padding: 12 },
  row: { justifyContent: 'space-between', marginBottom: 16 },
  menuCard: { width: '48%', backgroundColor: colors.surface, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, ...shadows.soft },
  menuImage: { width: '100%', height: 120, backgroundColor: '#2C2C38' },
  menuCardContent: { padding: 12 },
  menuItemName: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 8, height: 40 },
  menuItemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  menuItemPrice: { color: colors.accent, fontWeight: 'bold', fontSize: 16 },
  addButton: { backgroundColor: colors.accent, padding: 6, borderRadius: 8 },

  orderPanel: { flex: 2, backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, ...shadows.soft, borderTopWidth: 1, borderTopColor: colors.border },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  orderTitle: { color: colors.text, fontSize: 18, fontWeight: 'bold' },
  orderTotal: { color: colors.accent, fontSize: 24, fontWeight: '800' },
  orderList: { paddingBottom: 20 },
  orderItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.surfaceHighlight, padding: 12, borderRadius: 12, marginBottom: 8 },
  orderItemInfo: { flex: 1 },
  orderItemName: { color: colors.text, fontSize: 15, fontWeight: '600' },
  orderItemPrice: { color: colors.textSecondary, fontSize: 14, marginTop: 4 },
  orderItemNote: { color: colors.warning, fontSize: 12, marginTop: 6, fontStyle: 'italic' },
  orderItemActions: { flexDirection: 'row', alignItems: 'center', ml: 12 },
  noteButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(124, 58, 237, 0.15)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, marginRight: 12 },
  noteButtonText: { color: colors.accent, fontSize: 12, fontWeight: '600', marginLeft: 4 },
  deleteButton: { padding: 8, backgroundColor: colors.dangerBackground, borderRadius: 8 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, minHeight: 300 },
  modalTitle: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
  modalSubtitle: { color: colors.textSecondary, fontSize: 16, marginBottom: 20, marginTop: 4 },
  noteInput: { backgroundColor: colors.background, borderRadius: 12, color: colors.text, padding: 16, fontSize: 16, height: 100, textAlignVertical: 'top', borderWidth: 1, borderColor: colors.border },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 },
  modalButtonCancel: { flex: 1, paddingVertical: 16, borderRadius: 12, backgroundColor: colors.surfaceHighlight, marginRight: 8, alignItems: 'center' },
  modalButtonSave: { flex: 1, paddingVertical: 16, borderRadius: 12, backgroundColor: colors.accent, marginLeft: 8, alignItems: 'center', ...shadows.neon },
  modalButtonTextCancel: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  modalButtonTextSave: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
