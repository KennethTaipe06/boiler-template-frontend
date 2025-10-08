import { StyleSheet, View, Image, FlatList, Dimensions } from "react-native";
import { colors } from "@repo/ui";
import { Text } from "@/src/components/atoms";
import { useRickAndMortyCharacters, uceLogo } from "@repo/ui";

const { width } = Dimensions.get("window");
const SPACING = 16;
const NUM_COLUMNS = 2;
const ITEM_SIZE = (width - SPACING * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

export default function Index() {
  const { characters, loading, error } = useRickAndMortyCharacters();

  const renderItem = ({ item }: { item: (typeof characters)[0] }) => (
    <View style={styles.characterItem}>
      <Image source={{ uri: item.image }} style={styles.characterImage} />
      <Text variant="body" style={styles.characterName} numberOfLines={1}>
        {item.name}
      </Text>
      <Text variant="caption" style={styles.characterStatus}>
        {item.status}
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Image source={uceLogo} style={styles.logo} resizeMode="contain" />
      <Text variant="h2" style={styles.title}>
        Rick and Morty Characters
      </Text>
    </View>
  );

  const renderEmpty = () => {
    if (loading) {
      return (
        <View style={styles.centerContent}>
          <Text variant="body">Cargando personajes...</Text>
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.centerContent}>
          <Text variant="body" style={styles.errorText}>
            Error: {error}
          </Text>
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={characters}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={NUM_COLUMNS}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  listContent: {
    paddingHorizontal: SPACING,
    paddingBottom: SPACING,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: SPACING,
  },
  header: {
    alignItems: "center",
    paddingVertical: 24,
    marginBottom: SPACING,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  title: {
    textAlign: "center",
    color: colors.primary,
  },
  characterItem: {
    width: ITEM_SIZE,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  characterImage: {
    width: ITEM_SIZE - 24,
    height: ITEM_SIZE - 24,
    borderRadius: (ITEM_SIZE - 24) / 2,
    marginBottom: 8,
  },
  characterName: {
    textAlign: "center",
    marginBottom: 4,
  },
  characterStatus: {
    textAlign: "center",
    color: colors.secondary,
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  errorText: {
    color: "red",
    textAlign: "center",
  },
});
