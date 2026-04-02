import json
import os
import shutil

def convert_quests():
    """Converte pastas shared/ para estrutura da Unity"""
    os.makedirs("unity/Assets/Resources/Quests", exist_ok=True)
    quests_dir = "shared/quests"
    
    if os.path.exists(quests_dir):
        for file in os.listdir(quests_dir):
            if file.endswith(".json"):
                src = os.path.join(quests_dir, file)
                dst = os.path.join("unity/Assets/Resources/Quests", file)
                shutil.copy(src, dst)
                print(f"✓ Quest copiada: {file}")
    else:
        print(f"⚠ Diretório {quests_dir} não encontrado")

def convert_items():
    """Converte itens para estrutura da Unity"""
    os.makedirs("unity/Assets/Resources/Items", exist_ok=True)
    items_dir = "shared/items"
    
    if os.path.exists(items_dir):
        for file in os.listdir(items_dir):
            if file.endswith(".json"):
                src = os.path.join(items_dir, file)
                dst = os.path.join("unity/Assets/Resources/Items", file)
                shutil.copy(src, dst)
                print(f"✓ Item copiado: {file}")
    else:
        print(f"⚠ Diretório {items_dir} não encontrado")

def convert_npcs():
    """Converte NPCs para estrutura da Unity"""
    os.makedirs("unity/Assets/Resources/NPCs", exist_ok=True)
    npcs_dir = "shared/npcs"
    
    if os.path.exists(npcs_dir):
        for file in os.listdir(npcs_dir):
            if file.endswith(".json"):
                src = os.path.join(npcs_dir, file)
                dst = os.path.join("unity/Assets/Resources/NPCs", file)
                shutil.copy(src, dst)
                print(f"✓ NPC copiado: {file}")

def generate_item_scriptable_objects():
    """Gera um ScriptableObject C# para cada item (exemplo)"""
    print("⚠ Geração de ScriptableObjects não implementada ainda")
    print("   Próxima fase: automatizar criação de .cs baseado nos itens em shared/items")

if __name__ == "__main__":
    print("🚀 Iniciando migração para Unity...\n")
    
    convert_quests()
    convert_items()
    convert_npcs()
    
    print("\n✅ Migração preparada para Unity!")
    print("📂 Verifique os arquivos em unity/Assets/Resources/")
