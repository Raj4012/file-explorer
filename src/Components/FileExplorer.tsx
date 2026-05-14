import { useState } from 'react'
import TreeNode from './TreeNode'
import { v4 as uuidv4 } from 'uuid'
import type { FileNode } from '../Types'

const initialData: FileNode[] = [
  {
    id: uuidv4(),
    name: 'src',
    type: 'folder',
    children: [
      {
        id: uuidv4(),
        name: 'components',
        type: 'folder',
        children: [
          {
            id: uuidv4(),
            name: 'Button.tsx',
            type: 'file',
          },
          {
            id: uuidv4(),
            name: 'Tree.tsx',
            type: 'file',
          },
          {
            id: uuidv4(),
            name: 'TreeNode.tsx',
            type: 'file',
          },
        ],
      },

      {
        id: uuidv4(),
        name: 'App.tsx',
        type: 'file',
      },

      {
        id: uuidv4(),
        name: 'main.tsx',
        type: 'file',
      },

      {
        id: uuidv4(),
        name: 'index.css',
        type: 'file',
      },
    ],
  },

  {
    id: uuidv4(),
    name: 'public',
    type: 'folder',
    children: [],
  },

  {
    id: uuidv4(),
    name: 'package.json',
    type: 'file',
  },

  {
    id: uuidv4(),
    name: 'README.md',
    type: 'file',
  },
]
const FileExplorer = () => {
  const [tree, setTree] = useState<FileNode[]>(initialData)

  const addRootItem = (type: 'file' | 'folder') => {
    const name = prompt(`Enter ${type} name`)

    if (!name) return

    const newItem: FileNode = {
      id: uuidv4(),
      name,
      type,
      children: type === 'folder' ? [] : undefined,
    }

    setTree((prev) => [...prev, newItem])
  }

  return (
    <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">

      <div className="border-b px-6 py-4 bg-slate-50">
        <h1 className="text-2xl font-bold text-slate-800">
          File Explorer
        </h1>
      </div>

      <div className="flex gap-4 p-4 border-b bg-white">

        <button
          onClick={() => addRootItem('file')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          + New File
        </button>

        <button
          onClick={() => addRootItem('folder')}
          className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition"
        >
          + New Folder
        </button>

      </div>

      <div className="p-4">
        {tree.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            tree={tree}
            setTree={setTree}
          />
        ))}
      </div>

    </div>
  )
}

export default FileExplorer