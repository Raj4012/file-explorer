import { useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  File,
  Folder,
} from 'lucide-react'


import { v4 as uuidv4 } from 'uuid'
import type { FileNode } from '../Types'

interface Props {
  node: FileNode
  tree: FileNode[]
  setTree: React.Dispatch<React.SetStateAction<FileNode[]>>
}

const TreeNode = ({ node, tree, setTree }: Props) => {

  const [expanded, setExpanded] = useState(true)

  const updateTree = (
    nodes: FileNode[],
    id: string,
    callback: (node: FileNode) => FileNode | null
  ): FileNode[] => {

    return nodes
      .map((item) => {

        if (item.id === id) {
          return callback(item)
        }

        if (item.children) {
          return {
            ...item,
            children: updateTree(item.children, id, callback),
          }
        }

        return item
      })
      .filter(Boolean) as FileNode[]
  }

  const addChild = (type: 'file' | 'folder') => {

    const name = prompt(`Enter ${type} name`)

    if (!name) return

    const newItem: FileNode = {
      id: uuidv4(),
      name,
      type,
      children: type === 'folder' ? [] : undefined,
    }

    const updated = updateTree(tree, node.id, (current) => ({
      ...current,
      children: [...(current.children || []), newItem],
    }))

    setTree(updated)
    setExpanded(true)
  }

  const renameItem = () => {

    const newName = prompt('Enter new name', node.name)

    if (!newName) return

    const updated = updateTree(tree, node.id, (current) => ({
      ...current,
      name: newName,
    }))

    setTree(updated)
  }

  const deleteItem = () => {

    const updated = updateTree(tree, node.id, () => null)

    setTree(updated)
  }

  return (
    <div className="ml-4">

      <div className="group flex items-center justify-between py-1 px-2 rounded hover:bg-slate-100">

        <div className="flex items-center gap-2">

          {node.type === 'folder' && (
            <button onClick={() => setExpanded(!expanded)}>

              {expanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}

            </button>
          )}

          {node.type === 'folder' ? (
            <Folder
              size={18}
              className="text-blue-500"
            />
          ) : (
            <File
              size={18}
              className="text-slate-500"
            />
          )}

          <span>{node.name}</span>

        </div>

        <div className="hidden group-hover:flex gap-3 text-sm">

          {node.type === 'folder' && (
            <>
              <button
                onClick={() => addChild('file')}
                className="text-blue-600"
              >
                Add File
              </button>

              <button
                onClick={() => addChild('folder')}
                className="text-indigo-600"
              >
                Add Folder
              </button>
            </>
          )}

          <button
            onClick={renameItem}
            className="text-yellow-600"
          >
            Rename
          </button>

          <button
            onClick={deleteItem}
            className="text-red-600"
          >
            Delete
          </button>

        </div>

      </div>

      {expanded && node.children && (

        <div className="ml-4 border-l border-slate-200 pl-2">

          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              tree={tree}
              setTree={setTree}
            />
          ))}

        </div>

      )}

    </div>
  )
}

export default TreeNode